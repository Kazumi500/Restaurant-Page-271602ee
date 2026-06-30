const Contact = (function () {
  function render() {
    return `
      <section class="px-lg py-xl max-w-container-max mx-auto">
<div class="grid grid-cols-1 md:grid-cols-12 gap-xl">
<!-- Sidebar Info & Hours -->
<div class="md:col-span-5 space-y-xl">
<!-- Contact Info -->
<div>
<h2 class="font-headline-sm text-headline-sm text-primary mb-lg border-b border-outline-variant pb-base">Get in Touch</h2>
<div class="space-y-md">
<div class="flex items-start gap-md">
<span class="material-symbols-outlined text-primary" data-icon="location_on">location_on</span>
<div>
<p class="font-label-md text-label-md text-on-surface uppercase mb-xs">Location</p>
<p class="font-body-md text-body-md">842 Ashwood Grove<br/>Portland, OR 97205</p>
<p class="font-body-md text-body-md bg-black text-white p-3">(This Data Is Dummy, Not Real)</p>
</div>
</div>
<div class="flex items-start gap-md">
<span class="material-symbols-outlined text-primary" data-icon="call">call</span>
<div>
<p class="font-label-md text-label-md text-on-surface uppercase mb-xs">Phone</p>
<p class="font-body-md text-body-md">(503) 555-0192</p>
<p class="font-body-md text-body-md bg-black text-white p-3">(This Data Is Dummy, Not Real)</p>
</div>
</div>
<div class="flex items-start gap-md">
<span class="material-symbols-outlined text-primary" data-icon="mail">mail</span>
<div>
<p class="font-label-md text-label-md text-on-surface uppercase mb-xs">Email</p>
<p class="font-body-md text-body-md">hello@luminahearth.com</p>
<p class="font-body-md text-body-md bg-black text-white p-3">(This Data Is Dummy, Not Real)</p>
</div>
</div>
</div>
</div>
<!-- Operating Hours -->
<div class="bg-surface-container-low p-lg border border-outline-variant/10 rounded-lg">
<h2 class="font-headline-sm text-headline-sm text-primary mb-lg">At Your Service</h2>
<div class="space-y-sm">
<div class="flex justify-between items-end">
<span class="font-label-md text-label-md uppercase">Mon - Thu</span>
<div class="dotted-leader"></div>
<span class="font-body-md text-body-md italic">5:00 PM – 10:00 PM</span>
</div>
<div class="flex justify-between items-end">
<span class="font-label-md text-label-md uppercase">Fri - Sat</span>
<div class="dotted-leader"></div>
<span class="font-body-md text-body-md italic">12:00 PM – 11:00 PM</span>
</div>
<div class="flex justify-between items-end">
<span class="font-label-md text-label-md uppercase">Sunday</span>
<div class="dotted-leader"></div>
<span class="font-body-md text-body-md italic">10:00 AM – 9:00 PM</span>
</div>
</div>
<p class="mt-lg font-label-md text-label-md text-on-surface-variant italic text-center">Lunch service available Fri–Sun</p>
</div>
</div>
<!-- Contact/Reservation Form -->
<div class="md:col-span-7 bg-white p-lg md:p-xl border border-outline-variant/10 shadow-[20px_20px_60px_rgba(202,154,129,0.15)] relative">
<h2 class="font-headline-md text-headline-md text-primary mb-md">Gather at our Table</h2>
<p class="font-body-md text-body-md mb-xl text-on-surface-variant">Whether planning an intimate dinner or a grand celebration, share your details and we will craft your experience.</p>
<form class="grid grid-cols-1 md:grid-cols-2 gap-lg">
<div class="space-y-xs">
<label class="font-label-md text-label-md uppercase text-on-surface-variant">Full Name</label>
<input class="w-full bg-surface border-0 border-b border-outline focus:ring-0 focus:border-primary px-0 py-sm placeholder:text-outline-variant" placeholder="Elias Thorne" type="text"/>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md uppercase text-on-surface-variant">Email Address</label>
<input class="w-full bg-surface border-0 border-b border-outline focus:ring-0 focus:border-primary px-0 py-sm placeholder:text-outline-variant" placeholder="elias@example.com" type="email"/>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md uppercase text-on-surface-variant">Inquiry Type</label>
<select class="w-full bg-surface border-0 border-b border-outline focus:ring-0 focus:border-primary px-0 py-sm">
<option>Dinner Reservation</option>
<option>Private Dining Event</option>
<option>Press Inquiry</option>
<option>General Question</option>
</select>
</div>
<div class="space-y-xs">
<label class="font-label-md text-label-md uppercase text-on-surface-variant">Party Size</label>
<input class="w-full bg-surface border-0 border-b border-outline focus:ring-0 focus:border-primary px-0 py-sm placeholder:text-outline-variant" max="20" min="1" placeholder="2 Guests" type="number"/>
</div>
<div class="md:col-span-2 space-y-xs">
<label class="font-label-md text-label-md uppercase text-on-surface-variant">Your Message</label>
<textarea class="w-full bg-surface border-0 border-b border-outline focus:ring-0 focus:border-primary px-0 py-sm placeholder:text-outline-variant resize-none" placeholder="Tell us about your occasion..." rows="4"></textarea>
</div>
<div class="md:col-span-2 pt-md">
<button class="w-full bg-primary text-white py-md font-label-md text-label-md uppercase tracking-widest hover:bg-primary-container transition-all duration-300" type="submit">
                                Send Inquiry
                            </button>
</div>
</form>
</div>
</div>
</section>
<!-- Location Section -->
<section class="w-full bg-surface-dim">
<div class="max-w-container-max mx-auto px-lg py-xl">
<div class="grid grid-cols-1 md:grid-cols-2 items-center gap-xl">
<div class="order-2 md:order-1">
<div class="aspect-video w-full rounded-lg overflow-hidden border border-outline-variant/30 grayscale contrast-125" data-alt="A highly detailed artistic map of a modern city neighborhood in Portland Oregon. The map is stylized in a vintage architectural blueprint aesthetic with cream backgrounds and dark charcoal lines. Subtle highlights in oxblood red mark the location of Lumina Hearth. The mood is sophisticated and artisanal, suggesting a premium urban destination." data-location="Portland, OR" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAsPWkOvYSXib8rQtF2vYnZIg44NcRRuMcHrwXPRWEWc02350wvt7S1hHsRIZe_eVHQ7obDLeXAnAu57EgIgb7etSSjXTC_EEjsmk-fgHla2bWf8AwfMjwlYXRnaN9AZs-rvzcvkGXBgjrEpPrrazpB1BCBx7DtZ0zq8NsoU5eiKp8F0NOX677LeMu8U_4GJvtBDpAE1Ewbvox_0df0alIoJTPYqVzjZv6U35xMr4sRdAZDjbAiMVOgEvEuvkXaQ8ZLc1py9Fexj9E')">
<p class="font-body-md text-body-md bg-black text-white p-3">(This Data Is Dummy, Not Real)</p>
</div>
</div>
<div class="order-1 md:order-2 space-y-lg">
<h2 class="font-headline-md text-headline-md text-primary">Find the Hearth</h2>
<p class="font-body-lg text-body-lg">Located in the heart of Portland's historic Pearl District, our doors are easily accessible by foot or carriage.</p>
<div class="space-y-md">
<div class="flex items-center gap-md">
<span class="material-symbols-outlined text-primary" data-icon="directions_car">directions_car</span>
<p class="font-body-md text-body-md">Valet parking is available daily starting at 5:00 PM.</p>
</div>
<div class="flex items-center gap-md">
<span class="material-symbols-outlined text-primary" data-icon="train">train</span>
<p class="font-body-md text-body-md">Just a brief five-minute walk from Union Station.</p>
</div>
</div>
<a class="inline-block font-label-md text-label-md uppercase text-primary border-b border-primary pb-xs hover:text-secondary hover:border-secondary transition-all" href="#">Get Detailed Directions</a>
</div>
</div>
</div>
</section>
<!-- Atmospheric Quote -->
<section class="py-xl text-center bg-surface">
<div class="max-w-3xl mx-auto px-lg">
<p class="font-display-lg text-headline-md text-on-surface-variant italic leading-relaxed">
                    "This is Restaurant Page Project, The Odin Project Assignment"
                </p>
<div class="mt-md w-12 h-px bg-outline-variant mx-auto"></div>
</div>
</section>
    `;
  }

  return { render };
})();

export default Contact;