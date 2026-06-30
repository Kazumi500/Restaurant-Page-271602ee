const Menu = (function () {
  function render() {
    return `
     <section class="relative w-full h-[409px] md:h-[512px] flex items-center justify-center overflow-hidden">
<div class="absolute inset-0 z-0">
<div class="w-full h-full bg-cover bg-center transition-transform duration-1000 hover:scale-105" data-alt="A cinematic, low-angle shot of a rustic kitchen hearth with glowing embers and dancing orange flames. Dark, charred wood logs provide deep contrast against the warm, golden light illuminating a heavy cast-iron skillet nearby. The atmosphere is cozy, artisanal, and evocative of high-end open-fire cooking. Soft plumes of wood smoke drift through the air, creating a rich, atmospheric depth in a sophisticated lodge setting." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAhrEDiZnO7qZ4V0_zynb_4OCmgtdVGB9bI7_RGjBEcBKcFDOcRJm0s-f7rL2wsEPx8uzXNw1gfe9FBg5DDZlsjOqCPmb-oQNfJYu3_uDBbBi67cxg184dWmZZygIe-Yr15vBua46HS-rR3o1OIE4T5-MpzHF-JRXSgPlprQ_vHtl5C53oUUErisR6_UVHL4HfSoHYzgchfl2i8te8rB6NWp4cCOZHQZl9JcgIn_zApgOMmTJFUk7HBfuqxltqSPTEa8FqxqGAffTg')">
</div>
<div class="absolute inset-0 bg-on-background/40"></div>
</div>
<div class="relative z-10 text-center px-gutter">
<h1 class="font-display-lg text-display-lg text-surface-bright mb-sm">The Hearth's Bounty</h1>
<p class="font-body-lg text-body-lg text-surface-variant max-w-2xl mx-auto">Sebuah perayaan bahan-bahan segar yang dimasak di atas bara api kayu ek dan cedar.</p>
</div>
</section>
<!-- Menu Navigation (Tabs) -->
<div class="sticky top-20 bg-background/90 backdrop-blur-sm z-40 py-sm border-b border-outline/10">
<div class="flex justify-center gap-lg max-w-container-max mx-auto overflow-x-auto whitespace-nowrap px-gutter">
<a class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-all" href="#primaries">PRIMARIES</a>
<a class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-all" href="#the-hearth">THE HEARTH</a>
<a class="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-all" href="#final-embers">FINAL EMBERS</a>
</div>
</div>
<main class="max-w-container-max mx-auto px-gutter py-xl">
<!-- Primaries Section -->
<section class="mb-xl" id="primaries">
<div class="flex flex-col md:flex-row gap-lg items-start">
<div class="w-full md:w-1/3">
<h2 class="font-headline-md text-headline-md text-primary mb-md">Primaries</h2>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg">Hidangan pembuka yang menggugah selera, dipersiapkan untuk menyambut petualangan kuliner Anda.</p>
<div class="w-full aspect-[4/5] bg-cover bg-center rounded-none border border-outline/20" data-alt="Close-up of freshly baked wood-fired sourdough bread with a dark, crackling crust, resting on a rustic linen cloth. Beside it, a small ceramic bowl of smoked, golden butter topped with sea salt flakes. The lighting is warm and directional, highlighting the texture of the bread and the creamy butter, set against a dark wooden table in a high-end restaurant." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuC5lilqKb9kVvQlqkSdBCnjVEMXSCOVaLKwLfgMjVmxOHT3Hdllq_IGt-vCbdu4KQMd23zNqMKnUq-OWll3x6AWvMoOvURvdIvOAcui2lmTcaQjGRq1qIydI6NXq_52fLkT4qZfxUqNlZiT6YhQ9A5PG2O8HiJHTHUjxEVpxLyS6WMaZjp34TLowaIOmNKn8MTSvtfcCw3hDOgtVkyPhdhXbQqZSlxw10qc-tlmhFFLHyvCKjzFXo32kKCYFexmq7jIVyC5ULHGEyE')">
</div>
</div>
<div class="w-full md:w-2/3 space-y-lg">
<!-- Item 1 -->
<div class="group cursor-default">
<div class="menu-dotted-leader font-headline-sm text-headline-sm text-on-surface">
<span>Wood-fired Sourdough</span>
<span class="text-primary">65k</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-xs italic">Sourdough fermentasi 48 jam dengan mentega asap artisan dan taburan garam laut Maldon.</p>
</div>
<!-- Item 2 -->
<div class="group cursor-default">
<div class="menu-dotted-leader font-headline-sm text-headline-sm text-on-surface">
<span>Burnt Leeks with Romesco</span>
<span class="text-primary">85k</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-xs italic">Daun bawang yang dibakar hingga terkaramelisasi, disajikan dengan saus romesco kacang almond yang kaya rasa.</p>
</div>
<!-- Extra Item for visual balance -->
<div class="group cursor-default">
<div class="menu-dotted-leader font-headline-sm text-headline-sm text-on-surface">
<span>Smoked Bone Marrow</span>
<span class="text-primary">120k</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-xs italic">Sumsum tulang sapi panggang api dengan rempah-rempah segar dan roti gandum panggang.</p>
</div>
</div>
</div>
</section>
<!-- The Hearth Section (Main) -->
<section class="mb-xl py-xl border-y border-outline/10 bg-surface-container-lowest/50 -mx-gutter px-gutter" id="the-hearth">
<div class="max-w-container-max mx-auto text-center mb-lg">
<h2 class="font-display-lg text-display-lg text-primary">The Hearth</h2>
<div class="h-1 w-20 bg-secondary mx-auto mt-sm"></div>
<p class="font-body-lg text-body-lg text-on-surface-variant mt-md max-w-2xl mx-auto">Inti dari Lumina Hearth. Daging dan sayuran pilihan yang dimasak perlahan di atas bara api terbuka.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-lg">
<!-- Main Item 1 -->
<div class="flex flex-col">
<div class="w-full aspect-square bg-cover bg-center mb-md border border-outline/10 grayscale hover:grayscale-0 transition-all duration-500" data-alt="A thick, juicy oak-smoked Ribeye steak resting on a rustic wooden board. The meat has a perfect charred crust and a vibrant pink center. Wisps of smoke rise from the steak, and a sprig of charred rosemary lies next to it. Warm, dramatic side-lighting emphasizes the texture of the meat and the rustic table setting." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8HI7vW_aHSh2YRCxmuEntIvF5Ose-mt7A4P3hLkW3wbXYCr3l1GGJNy7CegWkrg1wDCE2l09dJ6h4NVB9IH7VHmP1KKIwNBEhjk3uCaXDhwyvSE3j7SsQQb7n_vdwD90dHB5vZGNKvZwmCtluFJ16db6awiDbsKvvMXR0Z3DsiK8dl24Gn-bILmBNzXMNQf0NIthO3sHDOHEDxuuqtF9GSoxsiJ52iRh1KM8erIUhJJ2jzG3IFpKTBKihOKf1Mru253aaV4Cv5Lw')"></div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Oak-Smoked Ribeye</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-sm">350g Wagyu MB5+ dipanggang di atas kayu ek, disajikan dengan jus tulang sumsum.</p>
<span class="font-label-md text-label-md text-primary">450k</span>
</div>
<!-- Main Item 2 -->
<div class="flex flex-col">
<div class="w-full aspect-square bg-cover bg-center mb-md border border-outline/10 grayscale hover:grayscale-0 transition-all duration-500" data-alt="Cedar-planked salmon fillet with a beautiful orange hue, cooked over an open fire. The salmon is topped with fresh herbs and thin lemon slices. The cedar plank is slightly charred at the edges, giving off a woody aroma. The presentation is elegant yet rustic, lit by the warm glow of nearby embers." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDDYzfOH_JEzz_biUyQG5KVG5yZIo700iBTQrlmP_52sZfD7P_JAg71odIBi3Drbf4uvBpUkwlVeCtM0xjy36DWyqFniI94PXi7YJdQ550ksCQqR0Fqi4twD3JIffG5K-trgtb2JaG-8zgeOA1fSOw5OqDCVgGmAxajltA6rgJoXsqxWThTMOzHWkztct45qeT5O6CTf0JhOxoWXR6CnC3iwc1E_rhKPcauD64pe-tQ-pSerDuyeS-0riKP6ADU-AKgdiTZfFVQc1I')"></div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Cedar-Planked Salmon</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-sm">Salmon liar dimasak perlahan di atas papan kayu cedar dengan lemon dan dill segar.</p>
<span class="font-label-md text-label-md text-primary">285k</span>
</div>
<!-- Main Item 3 -->
<div class="flex flex-col">
<div class="w-full aspect-square bg-cover bg-center mb-md border border-outline/10 grayscale hover:grayscale-0 transition-all duration-500" data-alt="A whole head of charred cauliflower, roasted to perfection with golden-brown edges. It is drizzled with creamy white tahini sauce and sprinkled with vibrant green parsley and pomegranate seeds. The dish is presented in a dark ceramic bowl, reflecting a modern, vegetable-forward fine dining aesthetic with warm lighting." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBppjOzK0XHjWaCBFI6peb3zwcRQf2LlTjh_qzZ-ZX21p_r9V8NeBwCatIn9Gxu_TA5FP1Z3loqzRCgtgQky_uixnJj57XnglyJNvQq1InymRVrfBovT74XSC6MqUDYpiS7w2AAjc0fLtnJ38gOEJyZWfuyVMKGIKy5GI-dCTghWIuJsEkd78EO1CiloQumyl18QnEvkmDJIkPqfAXu_4Ig4ebd1aZqm5iHKlU7aDlInQuDTJKCD0WQpa65j5cYlq9OGy7xHExvAUg')"></div>
<h3 class="font-headline-sm text-headline-sm text-on-surface">Charred Cauliflower</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-sm">Kembang kol utuh panggang bara dengan saus tahini, delima, dan kacang pinus.</p>
<div class="flex items-center gap-xs mt-xs">
<span class="bg-secondary-container text-on-secondary-container px-xs py-[2px] text-[10px] font-bold uppercase rounded-none">Vegan</span>
<span class="bg-secondary-container text-on-secondary-container px-xs py-[2px] text-[10px] font-bold uppercase rounded-none">Gluten-Free</span>
</div>
<span class="font-label-md text-label-md text-primary mt-sm">145k</span>
</div>
</div>
</section>
<!-- Final Embers Section -->
<section class="mb-xl" id="final-embers">
<div class="flex flex-col md:flex-row-reverse gap-lg items-center">
<div class="w-full md:w-1/2">
<h2 class="font-headline-md text-headline-md text-primary mb-md">Final Embers</h2>
<p class="font-body-md text-body-md text-on-surface-variant mb-lg text-right">Penutup yang manis namun berkarakter, menangkap esensi terakhir dari api unggun kami.</p>
<div class="space-y-lg text-right">
<div class="group">
<div class="menu-dotted-leader flex-row-reverse font-headline-sm text-headline-sm text-on-surface">
<span>Smoked Vanilla Gelato</span>
<span class="text-primary">55k</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-xs italic">Gelato vanila krimi yang diasapi dingin dengan kayu apel, disajikan dengan remah sarang lebah.</p>
</div>
<div class="group">
<div class="menu-dotted-leader flex-row-reverse font-headline-sm text-headline-sm text-on-surface">
<span>Roasted Peach Tart</span>
<span class="text-primary">75k</span>
</div>
<p class="font-body-md text-body-md text-on-surface-variant mt-xs italic">Persik yang dipanggang di atas bara dengan madu liar, disajikan di atas crust mentega yang renyah.</p>
</div>
</div>
</div>
<div class="w-full md:w-1/2 grid grid-cols-2 gap-md">
<div class="w-full aspect-[3/4] bg-cover bg-center rounded-none border border-outline/20 transform -rotate-2 hover:rotate-0 transition-transform duration-300" data-alt="A scoop of white vanilla gelato melting slightly in a textured dark bowl. Small curls of smoke surround the bowl, suggesting the smoky infusion. Golden honeycomb fragments and a single mint leaf garnish the top. The background is a dark, warm rustic wood, creating a moody and sophisticated dessert presentation." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBO25VrzWsESQWO9LpVFZ0wi5WlctPYIwZwLiYP3brYnYOkjTlCcjGcFqebxsnoVlp5UyIKxx5ey7JQ2-evP_3GBrOUDkIoYh8TOwKl7zJTG70TYZmDg_U31xsm73YIOc9BgdIIcqqDoOJyc2N182yXBdUU10VsHM4gfc-UePu3QKsV0hozIIeEF72eMQ2A9BWjpxgzawiGv-SXf8oC8LCptRmfv1HIGSVgzQkuv77DGST-ZPXzTjEuCmXJqrpidwuZnYreHyzcBn0')">
</div>
<div class="w-full aspect-[3/4] bg-cover bg-center rounded-none border border-outline/20 translate-y-8 transform rotate-2 hover:rotate-0 transition-transform duration-300" data-alt="A rustic peach tart with caramelized edges and bright orange peach slices. The crust is thick and golden-brown. It is presented on a minimalist ceramic plate with a drizzle of honey reflecting the light. The setting is warm and cozy, evoking the feeling of a refined lodge dessert." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8pvkL-kpPh8wKlkDW-qCd38KxgVjkj3d_i5nL9JcbCqFNiUS70XjOwqY-Z4Q17_RyOzTUEy6l20HoqV19fgtgYgSUU2tQU7oL-ZldC9T_AeMqAXbTa10vJXWY6xLDGzU6gl7hsDnFBWwDroYESfs4Jn5dOa-7UmVES-KG30_pDzMJoSl62SreNO8BBnsbbGmZP7gh23VinwGG6MJUUYts4S0jyF2jdoYiliS3J8ZuHQStf4S4gAYHXASUBRnNkyesMujB3lezxbI')">
</div>
</div>
</div>
</section>
<!-- CTA Section -->
<section class="mt-xl py-xl bg-primary text-on-primary text-center">
<h3 class="font-headline-md text-headline-md mb-md">Rasakan Kehangatan Api Kami</h3>
<p class="font-body-lg text-body-lg mb-lg opacity-90">Meja Anda sudah menanti di dekat perapian.</p>
<button class="border border-on-primary px-xl py-sm font-label-md text-label-md uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-all duration-300">
                Pesan Meja Sekarang
            </button>
</section>
    `;
  }

  return { render };
})();

export default Menu;