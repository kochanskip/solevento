// Edit each page's christmas-variants JSON to set names, descriptions and prices.
(() => {
    const variants = JSON.parse(document.getElementById('christmas-variants').textContent);
    const carousel = document.getElementById('productCarousel');
    const thumbs = document.querySelector('.product-thumbnails');
    function select(id) {
        const variant = variants.find(v => v.id === id) || variants[0];
        bootstrap.Carousel.getInstance(carousel)?.dispose();
        carousel.querySelector('.carousel-inner').replaceChildren();
        thumbs.replaceChildren();
        variant.images.forEach((src, i) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-item' + (i === 0 ? ' active' : '');
            const image = document.createElement('img');
            image.src = src;
            image.alt = variant.name;
            image.className = 'product-detail-image zoomable';
            image.addEventListener('click', () => image.classList.toggle('zoomed'));
            image.addEventListener('mousemove', event => {
                const rect = image.getBoundingClientRect();
                image.style.transformOrigin = `${(event.clientX - rect.left) / rect.width * 100}% ${(event.clientY - rect.top) / rect.height * 100}%`;
            });
            slide.append(image);
            carousel.querySelector('.carousel-inner').append(slide);
            const thumb = document.createElement('img');
            thumb.src = src.replace('/1200/', '/160/');
            thumb.alt = variant.name + ' ' + (i + 1);
            thumb.className = 'product-thumb' + (i === 0 ? ' active-thumb' : '');
            thumb.tabIndex = 0;
            const show = () => bootstrap.Carousel.getOrCreateInstance(carousel, { interval: false }).to(i);
            thumb.addEventListener('click', show);
            thumb.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
            thumbs.append(thumb);
        });
        carousel.querySelectorAll('.carousel-control-prev, .carousel-control-next').forEach(button => {
            button.hidden = variant.images.length < 2;
            button.style.display = variant.images.length < 2 ? 'none' : '';
        });
        new bootstrap.Carousel(carousel, { interval: false });
        document.querySelector('.product-item-name').textContent = variant.name;
        const description = document.getElementById('variant-description');
        description.replaceChildren();
        variant.description.split(/\n\s*\n/).forEach(text => {
            const paragraph = document.createElement('p');
            paragraph.textContent = text;
            description.append(paragraph);
        });
        const inspiration = document.createElement('p');
        const collectionLink = document.createElement('a');
        collectionLink.href = '../../../shop.html?collection=Chestnut%20Mountains';
        collectionLink.textContent = 'Chestnut Mountains';
        if (document.documentElement.lang === 'en') {
            inspiration.append('A perfect addition to the ', collectionLink, ' series which this work took inspiration from');
        } else {
            inspiration.append('Uma adição perfeita à coleção ', collectionLink, ', que serviu de inspiração para este trabalho.');
        }
        description.append(inspiration);
        if (variant.details?.length) {
            const list = document.createElement('ul');
            variant.details.forEach(text => {
                const item = document.createElement('li');
                item.textContent = text;
                list.append(item);
            });
            description.append(list);
        }
        document.querySelector('.product-price').textContent = variant.price === '[TBD]' ? '[TBD]' : `€${variant.price}*`;
        const email = document.querySelector('.email-btn');
        email.href = 'mailto:solevento.ceramics@gmail.com?subject=' + encodeURIComponent('Christmas / ' + variant.name) + '&body=' + encodeURIComponent(document.documentElement.lang === 'en' ? 'Hello! I would like to enquire about ' + variant.name : 'Olá! Gostaria de saber mais sobre ' + variant.name);
        document.querySelectorAll('[name="christmas-variant"]').forEach(radio => radio.checked = radio.value === variant.id);
    }
    carousel.addEventListener('slide.bs.carousel', e => {
        [...thumbs.children].forEach((thumb, i) => thumb.classList.toggle('active-thumb', i === e.to));
    });
    document.querySelectorAll('[name="christmas-variant"]').forEach(radio => radio.addEventListener('change', () => select(radio.value)));
    const filename = decodeURIComponent(location.pathname.split('/').pop()).replace('.html', '');
    select(filename);
})();
