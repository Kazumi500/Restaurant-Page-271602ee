const Home = (function () {
  function render() {
    return `
      <section class="relative min-h-[870px] flex items-center overflow-hidden">
            <div class="absolute inset-0 z-0">
                <div class="absolute inset-0 bg-black/40 z-10"></div>
                <img class="w-full h-full object-cover" data-alt="A warm, atmospheric wide-angle shot of Lumina Hearth's interior during golden hour. In the center, a large stone hearth glows with a roaring wood fire, casting amber light across reclaimed oak tables and leather-upholstered chairs. The ceiling features exposed dark wood beams and minimalist iron chandeliers. The mood is sophisticated, cozy, and artisanal, with a color palette of deep browns, charred oranges, and warm cream highlights." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx3vo5p2Bv4OAxLmg-kl9VhcXci7UT6YUXAtT8aBidOL6DmI0MBC34LbTCg4MdMMtfH7MoYZ4aiSxZIVuk24O5Qyaha3yHLbji-bV-xMudqJcnCKz1GAQFrIbGOiaiX2wsJ5R0C323g6EipxmA5PJ2F2YcNdfBjq5mx0oahmE4FyXr1qXhZij6lOnZOic_MVvzzzayh-E__LJuWBbGT2I_2aVmSBp7c-JxqQH_s3FJ7D7AqDHXzo3kf-LiIEn6i6s7y7KcAg3ghuc"/>
            </div>
            <div class="relative z-20 w-full max-w-container-max mx-auto px-gutter py-xl">
                <div class="max-w-2xl text-white">
                    <span class="inline-block py-1 px-3 bg-secondary text-on-secondary font-label-md text-label-md mb-md uppercase tracking-[0.2em]">Authentic Open-Fire Dining</span>
                    <h1 class="font-display-lg text-[80px] leading-[1.1] mb-md italic">The Soul of the Hearth, <br/>the Heart of the Farm.</h1>
                    <p class="font-body-lg text-body-lg mb-lg opacity-90 leading-relaxed max-w-4xl">At Lumina Hearth, we return to the primal roots of cooking. Every dish is a dialogue between seasonal ingredients and the transformative power of the open flame.</p>
                    <div class="flex flex-col gap-md">
                        <button class="bg-primary text-on-primary px-8 py-4 font-label-md text-label-md hover: opacity-90 transition-all uppercase tracking-widest border border-primary">Reserve Your Table</button>
                        <button class="border border-white/50 bg-white/10 backdrop-blur-sm text-white px-8 py-4 font-label-md text-label-md hover:bg-white/20 transition-all uppercase tracking-widest" data-page="menu">View Menu</button>
                    </div>
                </div>
            </div>
        </section>
        <section class="py-xl bg-background">
            <div class="max-w-container-max mx-auto px-gutter grid grid-cols-12 gap-xl items-center">
                <div class="col-span-5 order-1">
                    <div class="relative group">
                        <div class="absolute -inset-4 border border-outline/10 group-hover:inset-0 transition-all duration-700"></div>
                        <img class="w-full aspect-[4/5] object-cover" data-alt="A close-up, high-detail macro shot of a chef's hands carefully plating a signature dish at Lumina Hearth. A roasted heirloom carrot lies on a handmade ceramic plate, drizzled with a rich dark reduction. The lighting is focused and dramatic, highlighting the textures of the food and the fine dust of artisanal sea salt. The aesthetic is clean, professional, and deeply rooted in the farm-to-table philosophy." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9ifx9FPNa76WAlKqxBjwNgBGvs4iNsnlCjEW3jdva0TkzE-Dukq7ih00Tp5ivTNIZ-cEorhePkKUL30Ric9JR0dddAwaGqKrOHyjjVrISbAnrPI6wfMhYFICi-HqJ1Vzy7l9b-lh55AEoLoobX11_8TPzxy9xbqWBHDKH1ORHdqxmVY03QooIx9EdOkwlg7umQX-_bdVHkCIS5bh5JfPALvP_SjAUrCIjO8XdtRvoa41AJocvnrDEhAM9ACskCFmvwXVxRSyXZ3A"/>
                    </div>
                </div>
                <div class="col-span-7 order-2">
                    <div class="pl-md">
                        <h2 class="font-display-lg text-display-lg text-primary mb-md">Our Story: <br/>From Soil to Flame</h2>
                        <div class="space-y-md font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                            <p>Founded on the belief that great food begins with respect for the land, Lumina Hearth is more than a restaurant—it's a sanctuary for the senses. We partner exclusively with local small-batch farmers who share our commitment to regenerative practices.</p>
                            <p>Our kitchen is centered around a custom-built, wood-burning hearth, where Executive Chef Julian Thorne meticulously crafts menus that shift with the lunar cycles and the subtle whispers of the seasons.</p>
                        </div>
                        <div class="mt-lg flex items-center gap-md">
                            <button class="bg-primary text-on-primary px-10 py-4 font-label-md text-label-md hover:shadow-xl transition-all uppercase tracking-widest" data-page="menu">Discover Our Menu</button>
                            <div class="h-px bg-outline/20 grow hidden sm:block"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section class="py-xl bg-surface-container-low border-y border-outline/5">
            <div class="max-w-container-max mx-auto px-gutter">
                <div class="text-center mb-xl">
                    <h2 class="font-display-lg text-display-lg text-primary mb-sm">Artisanal Highlights</h2>
                    <p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto italic">A curated selection of our current seasonal favorites, forged in the hearth.</p>
                </div>
                <div class="grid grid-cols-4 gap-md">
                    <div class="col-span-2 row-span-2 group relative overflow-hidden bg-white border border-outline/10">
                        <div class="aspect-square md:aspect-auto h-full relative overflow-hidden">
                            <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A masterfully prepared Tomahawk steak, charred to perfection over an open wood fire at Lumina Hearth. The meat is resting on a rustic wooden board, topped with a bright green chimichurri and roasted garlic bulbs. Tendrils of aromatic smoke rise from the steak, creating a moody, atmospheric lighting effect. The style is modern tactile, showcasing the raw, sophisticated power of the hearth." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGH17FvwRlJSdX-3Pd4JjtkFBrcpXNLpYaqei4T1Q7iH7c5UVdU6G3H_e-c1I_8UXfzfD87gPDPEeBiFXS-3HYw8n_sYKDwaUF33V6HrNS21I7WRyof-zbLc_kb6DUuUfp1RNtJvyjc6A5ZhQFS_Oy5k0zQIqmRGsw8XDySQruaoyDDWYmpOfML5UkXiL6-tbXdnAf-SqKhbe_jpRFNI263h23hcv4WV_XinzQpsDd7CiHuBrcj6Kslj9prNda5EKTYD4lquIt5o4"/>
                            <div class="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div class="absolute bottom-0 left-0 p-lg translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                <h3 class="font-headline-sm text-white mb-xs">Oak-Smoked Tomahawk</h3>
                                <p class="text-white/80 font-body-md mb-md">Dry-aged 45 days, finished with bone marrow butter.</p>
                                <span class="text-white font-label-md border-b border-white pb-1 cursor-pointer">Order Detail</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-span-2 group relative overflow-hidden bg-white border border-outline/10 flex flex-row">
                        <div class="w-1/2 overflow-hidden">
                            <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A bowl of hand-crafted wild mushroom risotto served at Lumina Hearth. The dish is topped with shaved black truffles, crispy sage, and a drizzle of emerald-colored herb oil. The bowl is a rustic, hand-thrown clay piece with a subtle linen texture. The scene is bright and airy, capturing a refined, lighter side of the open-fire kitchen aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-6LskmqrnuZwkEIWKGklX_o0gjjNI2hk8HCP8iYs3kjlglU1WvurkDcBWYfuOd1rUFjxiFV58wZ3N3SBRc6Y2vFJ-YlXHpX3Qtg5CB6Zs5fAJB0LBCnopzfp055HS0gFQL4q8VZW8K_tfPQ53WAAzpUN_IYnfReBUzNGl8nDXCX0E7LjVqCFW_IjwGfGKLY5v6jJ0BTDq4onmRdVX9tmjUmY2CdK_iBHN1Y8wIcO3dAlo5lsxjygID3rJJUM3wI2BX5vScZpo_90"/>
                        </div>
                        <div class="p-md w-1/2 flex flex-col justify-center">
                            <span class="text-secondary font-label-md text-[10px] uppercase tracking-widest mb-xs">Seasonal Vegetarian</span>
                            <h3 class="font-headline-sm text-primary mb-sm">Hearth-Roasted Wild Fungi</h3>
                            <p class="font-body-md text-on-surface-variant mb-md">Foraged mushrooms, truffle emulsion, and preserved lemon.</p>
                            <div class="flex items-center">
                                <span class="font-body-md font-bold text-primary">$32</span>
                                <div class="dotted-leader"></div>
                                <span class="material-symbols-outlined text-outline cursor-pointer hover:text-primary">arrow_forward</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-span-2 group relative overflow-hidden bg-white border border-outline/10 flex flex-row">
                        <div class="p-md w-1/2 flex flex-col justify-center">
                            <span class="text-secondary font-label-md text-[10px] uppercase tracking-widest mb-xs">Post-Fire Sweet</span>
                            <h3 class="font-headline-sm text-primary mb-sm">Charred Orchard Peach</h3>
                            <p class="font-body-md text-on-surface-variant mb-md">Wildflower honey glaze, lavender-infused creme, basalt crumble.</p>
                            <div class="flex items-center">
                                <span class="font-body-md font-bold text-primary">$18</span>
                                <div class="dotted-leader"></div>
                                <span class="material-symbols-outlined text-outline cursor-pointer hover:text-primary">arrow_forward</span>
                            </div>
                        </div>
                        <div class="w-1/2 overflow-hidden">
                            <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A signature dessert from Lumina Hearth: a honey-glazed fire-roasted peach served with homemade lavender gelato and a sprinkle of toasted pistachios. The peach is slightly charred on the edges, glistening under warm studio lighting. The presentation is minimalist and elegant, placed on a crisp white plate that highlights the vibrant orange and purple colors of the ingredients." src="https://lh3.googleusercontent.com/aida-public/AB6AXuALoG-V_V-S5KMgZ8lIH4V-cZltZ682CgwwjmXTuG8p7ioU61euTjZwj8KdgVmAkjXwrofGnPFpNNoCNia3X7jKmiKHM3kfaNNKU9UKt-ZGvulmvU_1UhnH8DN33wsz_jMsTAXK_545qG_N5SpTYpFfABOyI59q0oI8S8wFFnEF5XrWUXoL99R2QntezsWWSGkjn4zCLCJo_39D0Fu1nIWNzcdufT8-xpBb93FabwbrA803_IwsyaKXU_tM_DV-sZ7fgL9f83GPGAw"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section class="py-xl bg-background overflow-hidden relative">
            <div class="max-w-container-max mx-auto px-gutter text-center relative z-10">
                <span class="material-symbols-outlined text-primary text-5xl mb-md opacity-20" style="font-variation-settings: 'FILL' 1;">format_quote</span>
                <div class="max-w-3xl mx-auto">
                    <p class="font-display-lg text-display-lg-mobile md:text-[36px] italic leading-relaxed text-on-surface mb-lg">
                        "Lumina Hearth isn't just a meal; it's an awakening. The primitive dance of the fire combined with the absolute precision of the technique creates something entirely transcendent."
                    </p>
                    <div class="flex items-center justify-center gap-sm">
                        <div class="w-12 h-[1px] bg-outline"></div>
                        <p class="font-label-md text-label-md uppercase tracking-[0.3em] text-secondary">Evelyn Vance, Culinary Critic</p>
                        <div class="w-12 h-[1px] bg-outline"></div>
                    </div>
                </div>
            </div>
        </section>
    `;
  }

  return { render };
})();

export default Home;