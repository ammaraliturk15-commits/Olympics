$(document).ready(function () {

  // 3D Tilt Effect

  $('.tilt-card').mousemove(function (e) {

    let rect = this.getBoundingClientRect();

    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    let centerX = rect.width / 2;
    let centerY = rect.height / 2;

    let rotateX = (y - centerY) / 10;
    let rotateY = (centerX - x) / 10;

    $(this).css(
      'transform',
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`
    );

  });

  // RESET

  $('.tilt-card').mouseleave(function () {

    $(this).css(
      'transform',
      'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    );

  });

  // CARD ANIMATION

  $('.sport-card').each(function (index) {

    $(this).css({
      opacity: '0',
      transform: 'translateY(50px)'
    });

    setTimeout(() => {

      $(this).css({
        opacity: '1',
        transform: 'translateY(0)',
        transition: '1s ease'
      });

    }, index * 150);

  });

});