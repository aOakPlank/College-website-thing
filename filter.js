"use strict";

function setupModelFilter(){
  var bar = document.getElementById('modelFilter');
  var search = document.getElementById('modelSearch');
  if (!bar || !search) return;

  var min = 0;
  var max = Infinity;

  function apply(){
    var query = search.value.toLowerCase().trim();
    var items = document.querySelectorAll('#modelCards [data-model-name], #modelRows [data-model-name]');
    for (var i = 0; i < items.length; i++){
      var item = items[i];
      var ratio = parseFloat(item.getAttribute('data-min'));
      var name = item.getAttribute('data-model-name');
      var inRange = ratio >= min && ratio <= max;
      var inSearch = !query || name.indexOf(query) !== -1;
      item.hidden = !(inRange && inSearch);
    }
  }

  bar.addEventListener('click', function(event){
    var button = event.target.closest('button');
    if (!button) return;
    var buttons = bar.querySelectorAll('button');
    for (var i = 0; i < buttons.length; i++) buttons[i].classList.remove('on');
    button.classList.add('on');
    min = parseFloat(button.dataset.min || '0');
    max = parseFloat(button.dataset.max || 'Infinity');
    apply();
  });

  search.addEventListener('input', apply);
  apply();
}

function setupGlossaryFilter(){
  var bar = document.getElementById('glosFilter');
  var search = document.getElementById('glosSearch');
  var grid = document.getElementById('glosGrid');
  var empty = document.getElementById('glosEmpty');
  if (!bar || !search || !grid) return;

  var category = 'all';

  function apply(){
    var query = search.value.toLowerCase().trim();
    var items = grid.querySelectorAll('.glos-item');
    var shown = 0;
    for (var i = 0; i < items.length; i++){
      var item = items[i];
      var inCategory = category === 'all' || item.getAttribute('data-cat') === category;
      var inSearch = !query || item.getAttribute('data-term').indexOf(query) !== -1;
      var show = inCategory && inSearch;
      item.hidden = !show;
      if (show) shown++;
    }
    if (empty) empty.hidden = shown > 0;
  }

  bar.addEventListener('click', function(event){
    var button = event.target.closest('button');
    if (!button) return;
    var buttons = bar.querySelectorAll('button');
    for (var i = 0; i < buttons.length; i++) buttons[i].classList.remove('on');
    button.classList.add('on');
    category = button.dataset.cat;
    apply();
  });

  search.addEventListener('input', apply);
  apply();
}

setupModelFilter();
setupGlossaryFilter();
