/**
 * map.js — Smart Polling Station Locator with rural/urban coverage & fallback
 */
'use strict';

function initMap() {
  var container = $id('map-content');
  if (!container) return;

  var stateOptions = getStateNames().map(function(s) { return '<option value="' + s + '">' + s + '</option>'; }).join('');

  container.innerHTML =
    '<div class="map-view">' +
      '<div class="map-header">' +
        '<h2 class="section-title">🗺️ Find Your Polling Station</h2>' +
        '<p class="section-subtitle">Search by state, district, and village/town/city name</p>' +
      '</div>' +
      '<div class="map-search-bar">' +
        '<div class="map-form">' +
          '<div class="form-row">' +
            '<div class="form-group"><label for="state-select">State / UT</label>' +
              '<select id="state-select" class="select-input"><option value="">-- Select State --</option>' + stateOptions + '</select></div>' +
            '<div class="form-group"><label for="district-select">District</label>' +
              '<select id="district-select" class="select-input" disabled><option value="">-- Select District --</option></select></div>' +
          '</div>' +
          '<div class="form-row">' +
            '<div class="form-group"><label for="location-input">Village / Town / City Name</label>' +
              '<input type="text" id="location-input" class="select-input" placeholder="e.g. Kothapalli, Araku, Bodh Gaya..." autocomplete="off"></div>' +
            '<div class="form-group" style="align-self:flex-end">' +
              '<button class="btn btn-accent btn-ripple" id="find-booth-btn" style="width:100%">🔍 Find Polling Station</button></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="map-notice"><span>⚠️</span><span>This is <strong>demo data</strong> for illustration. For real info, visit <a href="https://voters.eci.gov.in" target="_blank">voters.eci.gov.in</a> or call <strong>1950</strong>.</span></div>' +
      '<div id="map-results" class="map-results hidden"></div>' +
      '<div class="map-embed-wrap" id="map-embed-wrap">' +
        '<iframe id="gmap-iframe" class="gmap-iframe" width="100%" height="350" style="border:0;border-radius:12px" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=India&t=&z=5&ie=UTF8&iwloc=&output=embed"></iframe>' +
      '</div>' +
      '<div class="map-resources">' +
        '<h3>📋 Useful Links for Polling Station Info</h3>' +
        '<div class="resource-links">' +
          '<a href="https://voters.eci.gov.in/pollingstation" target="_blank" rel="noopener" class="resource-link">🔍 ECI Polling Station Search</a>' +
          '<a href="https://www.nvsp.in/" target="_blank" rel="noopener" class="resource-link">📝 NVSP Portal</a>' +
          '<a href="https://electoralsearch.eci.gov.in/" target="_blank" rel="noopener" class="resource-link">🗓️ Electoral Search</a>' +
          '<a href="tel:1950" class="resource-link">📞 Call Helpline: 1950</a>' +
        '</div>' +
      '</div>' +
    '</div>';

  // Wire up event handlers
  $id('state-select').addEventListener('change', _onStateChange);
  $id('find-booth-btn').addEventListener('click', _findBooths);
  $id('location-input').addEventListener('keydown', function(e) { if (e.key === 'Enter') _findBooths(); });
}

function _onStateChange() {
  var stateVal = $id('state-select').value;
  var distSelect = $id('district-select');
  distSelect.innerHTML = '<option value="">-- Select District --</option>';
  if (!stateVal) { distSelect.disabled = true; return; }

  var districts = getDistricts(stateVal);
  districts.forEach(function(d) {
    var opt = document.createElement('option');
    opt.value = d;
    opt.textContent = d;
    distSelect.appendChild(opt);
  });
  distSelect.disabled = false;
}

function _findBooths() {
  var state = $id('state-select').value;
  var district = $id('district-select').value;
  var query = ($id('location-input').value || '').trim();

  // Validation
  if (!state && !query) {
    _showMapMessage('⚠️ Please select a state or enter a location name.', 'warn');
    return;
  }

  // If no state selected but query given, search all states
  var results = searchLocations(query, state || '', district || '');

  if (results.length > 0) {
    _renderResults(results, query);
    // Update map
    var first = results[0];
    var mapQuery = first.name + ', ' + first.district + ', ' + first.state + ', India';
    _updateMapEmbed(mapQuery);
  } else if (district && state) {
    // Fallback: show all locations in the district
    var fallback = getDistrictFallback(state, district);
    if (fallback) {
      _renderDistrictFallback(fallback, query);
      _updateMapEmbed(district + ', ' + state + ', India');
    } else {
      _showMapMessage('❌ No data found for "' + (query || district) + '". Try a different search or call <strong>1950</strong> for help.', 'error');
    }
  } else if (state) {
    // Show all districts in the state
    var districts = getDistricts(state);
    if (districts.length > 0) {
      var allResults = searchLocations('', state, '');
      if (allResults.length > 0) {
        _renderResults(allResults, '');
        _updateMapEmbed(state + ', India');
      } else {
        _showMapMessage('❌ No data found for ' + state + '. Call <strong>1950</strong> for help.', 'error');
      }
    }
  } else {
    _showMapMessage('❌ No results found for "' + query + '". Try selecting a state and district first, or call <strong>1950</strong>.', 'error');
  }
}

function _renderResults(results, query) {
  var el = $id('map-results');
  if (!el) return;
  el.classList.remove('hidden');

  var title = query ? '📍 Results for "' + sanitize(query) + '"' : '📍 Available Polling Stations';
  var html = '<h3 class="map-results-title">' + title + '</h3><div class="station-cards">';

  results.forEach(function(r) {
    var typeBadge = r.type === 'village' ? '🌾 Village' : r.type === 'town' ? '🏘️ Town' : '🏙️ City';
    r.stations.forEach(function(s, i) {
      html += '<div class="station-card card">' +
        '<div class="station-meta"><span class="station-num">' + typeBadge + '</span><span class="station-loc">' + r.district + ', ' + r.state + '</span></div>' +
        '<h4 class="station-name">' + s.name + '</h4>' +
        '<p class="station-address">📍 ' + s.address + '</p>' +
        '<div class="station-booth">Booth No: <strong>' + s.booth + '</strong></div>' +
        '<a href="https://www.google.com/maps/search/' + encodeURIComponent(s.address) + '" target="_blank" rel="noopener" class="station-directions">🗺️ Get Directions</a>' +
      '</div>';
    });
  });

  html += '</div>';
  el.innerHTML = html;
}

function _renderDistrictFallback(fallback, query) {
  var el = $id('map-results');
  if (!el) return;
  el.classList.remove('hidden');

  var html = '<div class="fallback-notice"><span>ℹ️</span> <span>Exact match for "' + sanitize(query) + '" not found. Showing all stations in <strong>' + fallback.district + ', ' + fallback.state + '</strong>:</span></div>';
  html += '<div class="station-cards">';

  fallback.locations.forEach(function(loc) {
    var typeBadge = loc.type === 'village' ? '🌾 Village' : loc.type === 'town' ? '🏘️ Town' : '🏙️ City';
    loc.stations.forEach(function(s) {
      html += '<div class="station-card card">' +
        '<div class="station-meta"><span class="station-num">' + typeBadge + '</span><span class="station-loc">' + loc.locationName + '</span></div>' +
        '<h4 class="station-name">' + s.name + '</h4>' +
        '<p class="station-address">📍 ' + s.address + '</p>' +
        '<div class="station-booth">Booth No: <strong>' + s.booth + '</strong></div>' +
        '<a href="https://www.google.com/maps/search/' + encodeURIComponent(s.address) + '" target="_blank" rel="noopener" class="station-directions">🗺️ Get Directions</a>' +
      '</div>';
    });
  });

  html += '</div>';
  el.innerHTML = html;
}

function _updateMapEmbed(query) {
  var iframe = $id('gmap-iframe');
  if (!iframe) return;
  try {
    iframe.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(query) + '&t=&z=12&ie=UTF8&iwloc=&output=embed';
  } catch (e) {
    // Fallback if embed fails
    var wrap = $id('map-embed-wrap');
    if (wrap) wrap.innerHTML = '<div class="map-fallback-msg">📍 Map unavailable. <a href="https://www.google.com/maps/search/' + encodeURIComponent(query) + '" target="_blank">Open in Google Maps</a></div>';
  }
}

function _showMapMessage(msg, type) {
  var el = $id('map-results');
  if (!el) return;
  el.classList.remove('hidden');
  el.innerHTML = '<div class="map-msg ' + (type || 'info') + '">' + msg + '</div>';
}
