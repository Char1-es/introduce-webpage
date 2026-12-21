/**
 * 스크롤 애니메이션 (Intersection Observer)
 * .reveal 요소가 화면에 20% 이상 보이면 .show 클래스를 추가해 나타나게 한다.
 */
(() => {
  const THRESHOLD = 0.2;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('show');
        observer.unobserve(target); // 한 번 나타난 요소는 더 이상 관찰하지 않음
      });
    },
    { threshold: THRESHOLD }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();
