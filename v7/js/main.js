$(function () {
    var wheel = document.querySelector('.wheel-img');
    var resultWrapper = document.querySelector('.spin-result-wrapper');
    
  
    $('.cursor-text').click(function () {
        $('.cursor-text').css('pointer-events', 'none');
        if (wheel.classList.contains('rotated')) {
            resultWrapper.style.display = "block";
        } else {
            wheel.classList.add('super-rotation');
            setTimeout(function () {
                resultWrapper.style.display = "block";
            }, 8000);
            // Ocultar spin-wrapper a los 1s
            setTimeout(function () {
                $('.spin-wrapper').slideUp();
            }, 8000);
            
            // Mostrar el form a los 10s
            setTimeout(function () {
                $('.form').slideDown();
            }, 10000);
            wheel.classList.add('rotated');
        }
    });

    $('a.wheel_link').click(function (e) {
        e.preventDefault();
        $('.spin-result-wrapper').fadeOut();
        var top = $('#toform').offset().top;
        $('body,html').animate({
            scrollTop: top
        }, 800);
    });
});
