import gsap from "gsap";

export function initPricingAnimations(): void {
  const items = document.querySelectorAll<HTMLElement>("#pricing [data-pricing-reveal]");
  items.forEach((item) => {
    gsap.fromTo(
      item,
      { opacity: 0.65, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.48,
        ease: "power2.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: item, start: "top 94%", once: true },
      },
    );
  });
}
