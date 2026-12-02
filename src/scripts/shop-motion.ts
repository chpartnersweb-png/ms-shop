import Lenis from 'lenis';
import { gsap } from 'gsap';

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', (context) => {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.12,
    syncTouch: false,
    stopInertiaOnNavigate: true,
  });

  const fragment = document.getElementById(location.hash.slice(1));
  const viewportBottom = document.documentElement.clientHeight;
  const pending = new Set(
    Array.from(
      document.querySelectorAll<HTMLElement>(
        '[data-motion-heading], [data-motion-reveal], [data-motion-cascade] > *',
      ),
    ).filter((element) =>
      element.getBoundingClientRect().top > viewportBottom + 24 &&
      !element.contains(document.activeElement) &&
      !element.contains(fragment) &&
      !fragment?.contains(element),
    ),
  );
  const reveals = new Set(pending);

  const observer = new IntersectionObserver((entries) => {
    const entering = entries
      .filter(({ isIntersecting, target }) => isIntersecting && pending.delete(target as HTMLElement))
      .map(({ target }) => target as HTMLElement);

    if (!entering.length) return;

    entering.forEach((element) => observer.unobserve(element));
    context.add(() => {
      gsap.to(entering, {
        y: 0,
        opacity: 1,
        duration: 0.44,
        stagger: 0.035,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        onComplete: () => entering.forEach((element) => reveals.delete(element)),
      });
    });
  }, { rootMargin: '0px 0px 18px 0px' });

  // Prepare only content below the fold so visible elements never jump back to a starting pose.
  if (pending.size) {
    gsap.set([...pending], { y: 8, opacity: 0.62 });
    pending.forEach((element) => observer.observe(element));
  }

  const revealImmediately = (target: Element | null) => {
    if (!target) return;

    for (const element of reveals) {
      if (!element.contains(target) && !target.contains(element)) continue;

      reveals.delete(element);
      pending.delete(element);
      observer.unobserve(element);
      gsap.killTweensOf(element);
      gsap.set(element, { clearProps: 'transform,opacity' });
    }
  };

  // Let the browser navigate to the fragment and handle focus and history.
  const resetBeforeFragmentJump = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest<HTMLAnchorElement>('a[href]');
    if (
      link?.hash &&
      link.origin === location.origin &&
      link.pathname === location.pathname &&
      link.search === location.search
    ) {
      lenis.reset();
      revealImmediately(document.getElementById(link.hash.slice(1)));
    }
  };
  const resetAfterFragmentChange = () => {
    lenis.reset();
    revealImmediately(document.getElementById(location.hash.slice(1)));
  };
  const revealFocusedElement = (event: FocusEvent) => {
    if (event.target instanceof Element) revealImmediately(event.target);
  };
  const syncDialogScroll = () => {
    if (document.querySelector('[data-product-dialog][open]')) {
      lenis.stop();
    } else {
      lenis.start();
    }
  };

  syncDialogScroll();
  document.addEventListener('click', resetBeforeFragmentJump);
  document.addEventListener('focusin', revealFocusedElement);
  document.addEventListener('shop:dialogchange', syncDialogScroll);
  window.addEventListener('hashchange', resetAfterFragmentChange);

  return () => {
    observer.disconnect();
    document.removeEventListener('click', resetBeforeFragmentJump);
    document.removeEventListener('focusin', revealFocusedElement);
    document.removeEventListener('shop:dialogchange', syncDialogScroll);
    window.removeEventListener('hashchange', resetAfterFragmentChange);
    lenis.destroy();
  };
});
