function cell(_el, cls) {
  if (_el.classList.contains(cls)) return _el;
  if (_el === document.body) return null;
  return cell(_el.parentNode, cls);
}

addEventListener('click', e => {
  let _t = e.target,
    _p = cell(_t, 'cell');

  if (_p)
    _p.parentNode.style.setProperty('--k', _p.style.getPropertyValue('--i'));
});
