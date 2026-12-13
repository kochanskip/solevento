(() => {
    const pt = document.documentElement.lang !== 'en';
    const name = pt ? 'Caneca de viagem metade vidrada' : 'Half and Half Travel Mug';
    function update() {
        const large = document.querySelector('[name="mug-size"]:checked').value === 'large';
        document.querySelector('.product-price').textContent = large ? '€30*' : '€27*';
        const size = pt ? (large ? 'Grande' : 'Pequena') : (large ? 'Large' : 'Small');
        document.getElementById('mug-capacity').textContent = `${pt ? 'Capacidade' : 'Capacity'}: ~ ${large ? 280 : 230} ml`;
        document.getElementById('mug-diameter').textContent = `${pt ? 'Diâmetro aprox.' : 'Approx. diameter'}: ${large ? '8.5' : '8'} cm (${large ? '8' : '7.5'} cm ${pt ? 'na base' : 'at the bottom'})`;
        document.getElementById('mug-height').textContent = `${pt ? 'Altura aprox.' : 'Approx. height'}: ${large ? '12' : '10.5'} cm`;
        document.querySelector('.email-btn').href = 'mailto:solevento.ceramics@gmail.com?subject=' + encodeURIComponent(`Chestnut Mountains / ${name} / ${size}`);
    }
    document.querySelectorAll('[name="mug-size"]').forEach(radio => radio.addEventListener('change', update));
    update();
})();
