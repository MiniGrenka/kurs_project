const scrollContainer = document.getElementById('tariffsScroll');
const sliderBox = document.getElementById('tariffsSliderBox');
const rangeInput = document.getElementById('tariffsRange');

if (scrollContainer && sliderBox && rangeInput) {
    // Проверяем, нужна ли прокрутка на текущем разрешении экрана
    const updateSliderState = () => {
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;

        if (maxScroll > 2) {
            sliderBox.classList.add('is-visible');
            rangeInput.value = (scrollContainer.scrollLeft / maxScroll) * 100;
        } else {
            sliderBox.classList.remove('is-visible');
            rangeInput.value = 0;
        }
    };

    // 1. Тянем ползунок -> скроллится таблица
    rangeInput.addEventListener('input', () => {
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
        scrollContainer.scrollLeft = (Number(rangeInput.value) / 100) * maxScroll;
    });

    // 2. Свайпаем таблицу пальцем -> двигается ползунок
    scrollContainer.addEventListener('scroll', () => {
        const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
        if (maxScroll > 0) {
            rangeInput.value = (scrollContainer.scrollLeft / maxScroll) * 100;
        }
    }, { passive: true });

    // Пересчитываем при загрузке и изменении размера окна
    window.addEventListener('resize', updateSliderState);
    updateSliderState();
}