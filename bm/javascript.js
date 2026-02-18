/* ===== NAVBAR + I18N + SERVICE POPUP ===== */

const translations = {
    gu: {
        "Home": "હોમ",
        "Services": "સેવાઓ",
        "Features": "વિશેષતાઓ",
        "Contact": "સંપર્ક",
        "Book Now": "હમણાં બુક કરો",
        "Premium RO Service Solutions": "પ્રિમિયમ RO સેવા ઉકેલો",
        "Industrial | Commercial | Domestic": "ઔદ્યોગિક | વ્યાપારી | ઘરેલુ",
        "Explore Services": "સેવાઓ જુઓ",
        "Our Services": "અમારી સેવાઓ",
        "Professional RO solutions tailored to your needs with expert technicians and premium quality service.": "તમારી જરૂરિયાત મુજબ નિષ્ણાત ટેકનિશિયન દ્વારા પ્રિમિયમ ગુણવત્તાની RO સેવાઓ.",
        "SMART RO": "સ્માર્ટ RO",
        "Advanced water treatment plants with comprehensive servicing, maintenance, and optimal performance solutions for large-scale operations.": "મોટા સ્તરની કામગીરી માટે અદ્યતન વોટર ટ્રીટમેન્ટ પ્લાન્ટ, સંપૂર્ણ સર્વિસિંગ અને મેન્ટેનન્સ ઉકેલો.",
        "Automatic DM Plant 10*54": "ઓટોમેટિક DM પ્લાન્ટ 10*54",
        "Specialized solutions for hotels, hospitals, offices, and restaurants ensuring pure water supply for all commercial needs.": "હોટેલ, હોસ્પિટલ, ઓફિસ અને રેસ્ટોરન્ટ માટે શુદ્ધ પાણીની વ્યાપારી જરૂરિયાતોને અનુરૂપ ઉકેલો.",
        "Community Softener": "કમ્યુનિટી સોફ્ટનર",
        "Home water purifiers repair, filter replacement, and annual maintenance contracts for clean drinking water at home.": "ઘરેલુ વોટર પ્યુરિફાયર રિપેર, ફિલ્ટર બદલાવ અને વાર્ષિક જાળવણી સેવા.",
        "TRADITIONAL PUMP": "પરંપરાગત પંપ",
        "Expert installation of RO systems with proper pipeline setup, tank configuration, and post-installation testing.": "સાચી પાઇપલાઇન અને ટેન્ક સેટઅપ સાથે RO સિસ્ટમનું નિષ્ણાત ઇન્સ્ટોલેશન અને ટેસ્ટિંગ.",
        "100 LPH RO With 4021-Pro": "100 LPH RO વિથ 4021-Pro",
        "High-quality membrane replacement and cleaning services for optimal filtration performance.": "ઉચ્ચ ગુણવત્તાવાળા મેમ્બ્રેન બદલાવ અને ક્લીનિંગથી શ્રેષ્ઠ ફિલ્ટ્રેશન કામગીરી.",
        "Softener With Sand Filter": "સૅન્ડ ફિલ્ટર સાથે સોફ્ટનર",
        "Ultraviolet water purification systems for bacteria and virus elimination.": "બેક્ટેરિયા અને વાયરસ દૂર કરવા માટે અલ્ટ્રાવાયોલેટ શુદ્ધિકરણ સિસ્ટમ.",
        "todi - Cooler": "ટોડી - કૂલર",
        "Ultrafiltration membrane services for superior water quality without chemicals.": "રાસાયણિક વિના ઉત્તમ પાણી ગુણવત્તા માટે અલ્ટ્રાફિલ્ટ્રેશન મેમ્બ્રેન સેવાઓ.",
        "Raindrop Water Softener": "રેન્ડ્રોપ વોટર સોફ્ટનર",
        "Industrial and commercial water softening solutions to remove hard water minerals.": "કઠોર પાણીના ખનિજ દૂર કરવા ઔદ્યોગિક અને વ્યાપારી સોફ્ટનિંગ ઉકેલો.",
        "Raindrop Commercial Plant": "રેન્ડ્રોપ કોમર્શિયલ પ્લાન્ટ",
        "Original filter cartridges and regular replacement services for continuous pure water.": "નિરંતર શુદ્ધ પાણી માટે મૂળ ફિલ્ટર કાર્ટ્રિજ અને નિયમિત બદલાવ સેવા.",
        "Salt Tablet": "સોલ્ટ ટેબ્લેટ",
        "Expert repair and maintenance for all types of water pumps and pressure systems.": "બધા પ્રકારના વોટર પંપ અને પ્રેશર સિસ્ટમ માટે નિષ્ણાત રિપેર અને મેન્ટેનન્સ.",
        "Raindrop 50LPH RO": "રેન્ડ્રોપ 50LPH RO",
        "Professional cleaning of water tanks, overhead tanks, and storage reservoirs.": "વોટર ટેન્ક, ઓવરહેડ ટેન્ક અને સ્ટોરેજ ટાંકીની વ્યાવસાયિક સફાઈ સેવા.",
        "Automatic UF": "ઓટોમેટિક UF",
        "Complete pipeline installation, repair, and maintenance for RO systems.": "RO સિસ્ટમ માટે સંપૂર્ણ પાઇપલાઇન ઇન્સ્ટોલેશન, રિપેર અને મેન્ટેનન્સ.",
        "Todi-I SS 25 Lph": "ટોડી-I SS 25 Lph",
        "Premium faucet installation and repair services with variety of designs available.": "વિવિધ ડિઝાઇન સાથે પ્રિમિયમ ફૉસેટ ઇન્સ્ટોલેશન અને રિપેર સેવાઓ.",
        "Water Softener BFT": "વોટર સોફ્ટનર BFT",
        "Authorized service for Aquaguard brand water purifiers and RO systems.": "Aquaguard બ્રાન્ડ વોટર પ્યુરિફાયર અને RO સિસ્ટમ માટે અધિકૃત સેવા.",
        "BFT TECHNOLOGY": "BFT ટેકનોલોજી",
        "Expert maintenance and repair services for Kent RO water purifiers.": "Kent RO વોટર પ્યુરિફાયર માટે નિષ્ણાત મેન્ટેનન્સ અને રિપેર સેવા.",
        "Twin Tank Softener": "ટ્વિન ટેન્ક સોફ્ટનર",
        "Professional servicing for Livpure RO systems with genuine spare parts.": "Livpure RO સિસ્ટમ માટે મૂળ સ્પેર પાર્ટ્સ સાથે વ્યાવસાયિક સર્વિસિંગ.",
        "Water Softener": "વોટર સોફ્ટનર",
        "Complete maintenance solutions for Pureit water purifiers.": "Pureit વોટર પ્યુરિફાયર માટે સંપૂર્ણ જાળવણી ઉકેલો.",
        "AUTO BOOSTER PUMP": "ઓટો બૂસ્ટર પંપ",
        "Authorized service center for Blue Star water cooling and purification systems.": "Blue Star વોટર કૂલિંગ અને શુદ્ધિકરણ સિસ્ટમ માટે અધિકૃત સેવા કેન્દ્ર.",
        "Raindrop 150.LPH RO PLANT": "રેન્ડ્રોપ 150.LPH RO પ્લાન્ટ",
        "Specialized repair and maintenance for Hitman RO water purifiers.": "Hitman RO વોટર પ્યુરિફાયર માટે વિશિષ્ટ રિપેર અને મેન્ટેનન્સ.",
        "Expert Technicians": "નિષ્ણાત ટેકનિશિયન",
        "Certified professionals": "પ્રમાણિત વ્યાવસાયિકો",
        "Quick Service": "ઝડપી સેવા",
        "Same day response": "એજ દિવસે પ્રતિસાદ",
        "Warranty": "વૉરંટી",
        "Quality guaranteed": "ગુણવત્તાની ખાતરી",
        "24/7 Support": "24/7 સપોર્ટ",
        "Always available": "હંમેશા ઉપલબ્ધ",
        "Book This Service": "આ સેવા બુક કરો",
        "Contact Us": "અમારો સંપર્ક કરો",
        "Get in touch with us for any queries or to book a service. We're here to help!": "કોઈપણ પૂછપરછ અથવા સેવા બુકિંગ માટે અમારો સંપર્ક કરો. અમે મદદ માટે તૈયાર છીએ.",
        "Call Us": "અમને કૉલ કરો",
        "Available 24/7 for emergencies": "આકસ્મિક સ્થિતિ માટે 24/7 ઉપલબ્ધ",
        "Email Us": "અમને ઇમેઇલ કરો",
        "We reply within 24 hours": "અમે 24 કલાકમાં જવાબ આપીએ છીએ",
        "Business Hours": "કાર્ય સમય",
        "Monday - Saturday: 9:00 AM - 6:00 PM": "સોમવાર - શનિવાર: 9:00 AM - 6:00 PM",
        "Service Area": "સેવા વિસ્તાર",
        "Serving all major areas": "બધા મુખ્ય વિસ્તારોમાં સેવા",
        "Industrial, Commercial & Domestic": "ઔદ્યોગિક, વ્યાપારી અને ઘરેલુ",
        "Ready to Get Started?": "શરૂ કરવા તૈયાર છો?",
        "Contact us today for a free consultation and quote!": "મફત સલાહ અને કોટ માટે આજે જ સંપર્ક કરો!",
        "Book Your Service": "તમારી સેવા બુક કરો",
        "Fill the form below and our team will contact you shortly.": "નીચેનો ફોર્મ ભરો, અમારી ટીમ ટૂંક સમયમાં સંપર્ક કરશે.",
        "Request Service": "સેવા માટે વિનંતી",
        "Full Name": "પૂરું નામ",
        "Mobile Number": "મોબાઇલ નંબર",
        "Select Service Type": "સેવા પ્રકાર પસંદ કરો",
        "Industrial RO": "ઔદ્યોગિક RO",
        "Commercial RO": "વ્યાપારી RO",
        "Domestic RO": "ઘરેલુ RO",
        "Installation": "ઇન્સ્ટોલેશન",
        "Annual Maintenance": "વાર્ષિક જાળવણી",
        "Address": "સરનામું",
        "Problem Details": "સમસ્યાની વિગતો",
        "Submit Booking Request": "બુકિંગ વિનંતી મોકલો",
        "Booking Submitted Successfully!": "બુકિંગ સફળતાપૂર્વક સબમિટ થયું!",
        "All rights reserved.": "બધા અધિકારો સુરક્ષિત.",
        "(c) 2026 Mitul P. Suthar RO Service. All rights reserved.": "(c) 2026 મિતુલ પી. સુથાર RO સેવા. બધા અધિકારો સુરક્ષિત.",
        "Please fill in your Name and Mobile Number": "કૃપા કરીને નામ અને મોબાઇલ નંબર દાખલ કરો",
        "Please select a Service Type": "કૃપા કરીને સેવા પ્રકાર પસંદ કરો",
        "Name": "નામ",
        "Mobile": "મોબાઇલ",
        "Service Type": "સેવા પ્રકાર",
        "Address/Details": "સરનામું/વિગતો",
        "Not provided": "આપેલ નથી",
        "Thank you for booking with us! We will contact you shortly.": "અમારી સાથે બુકિંગ કરવા બદલ આભાર! અમે ટૂંક સમયમાં સંપર્ક કરીશું.",
        "DHYANY WATER CARE": "ધ્યાની વોટર કેર"
    }
};

/* ===== SERVICE DETAILS DATA ===== */
const serviceDetails = {
    "SMART RO": {
        description: "Advanced water treatment plants with comprehensive servicing, maintenance, and optimal performance solutions for large-scale operations.",
        about: "Our SMART RO systems utilize cutting-edge membrane technology to deliver superior water purification. Perfect for factories, manufacturing units, and large residential complexes. Features include automatic flush, digital monitoring, and energy-efficient operation."
    },
    "Automatic DM Plant 10*54": {
        description: "Specialized solutions for hotels, hospitals, offices, and restaurants ensuring pure water supply for all commercial needs.",
        about: "Deionization (DM) plants remove all ionized salts and minerals from water. Ideal for laboratories, pharmaceutical companies, and food processing units. Our 10*54 model offers high flow rate with minimal maintenance requirements."
    },
    "Community Softener": {
        description: "Home water purifiers repair, filter replacement, and annual maintenance contracts for clean drinking water at home.",
        about: "Community water softeners serve multiple households by removing hardness-causing minerals like calcium and magnesium. Reduces scale buildup in pipes and appliances, extending their lifespan while providing softer water for bathing and cleaning."
    },
    "TRADITIONAL PUMP": {
        description: "Expert installation of RO systems with proper pipeline setup, tank configuration, and post-installation testing.",
        about: "Traditional centrifugal pumps are reliable and cost-effective for water transfer applications. Suitable for borewells, sumps, and overhead tanks. We offer installation, repair, and maintenance services for all pump types."
    },
    "100 LPH RO With 4021-Pro": {
        description: "High-quality membrane replacement and cleaning services for optimal filtration performance.",
        about: "The 100 LPH RO with 4021-Pro membrane delivers consistent pure water output for small offices and households. Features include automatic shut-off, built-in pressure gauge, and high-rejection membrane for superior water quality."
    },
    "Softener With Sand Filter": {
        description: "Ultraviolet water purification systems for bacteria and virus elimination.",
        about: "Combination of sand filter and water softener provides comprehensive water treatment. The sand filter removes sediments and particles, while the softener handles hard water minerals. Ideal for industrial and commercial applications."
    },
    "todi - Cooler": {
        description: "Ultrafiltration membrane services for superior water quality without chemicals.",
        about: "Todi Coolers are designed for efficient cooling in commercial spaces. Features include eco-friendly refrigerant, automatic temperature control, and low power consumption. Perfect for offices, shops, and small warehouses."
    },
    "Raindrop Water Softener": {
        description: "Industrial and commercial water softening solutions to remove hard water minerals.",
        about: "Raindrop water softeners use ion-exchange technology to remove hardness minerals. Prevents scale formation in boilers, cooling towers, and pipeline systems. Available in various capacities to meet different industrial requirements."
    },
    "Raindrop Commercial Plant": {
        description: "Original filter cartridges and regular replacement services for continuous pure water.",
        about: "Raindrop commercial RO plants are designed for hotels, hospitals, and large establishments. Features include multi-stage filtration, UV sterilization, and automatic operations. We provide genuine filter cartridges and annual maintenance contracts."
    },
    "Salt Tablet": {
        description: "Expert repair and maintenance for all types of water pumps and pressure systems.",
        about: "High-purity salt tablets for water softeners and industrial applications. Ensures efficient regeneration of resin beads in softeners. Available in bulk quantities with free delivery within service area."
    },
    "Raindrop 50LPH RO": {
        description: "Professional cleaning of water tanks, overhead tanks, and storage reservoirs.",
        about: "Compact 50 LPH RO system perfect for small offices and households. Features include compact design, easy installation, and low maintenance. Removes harmful contaminants while retaining essential minerals."
    },
    "Automatic UF": {
        description: "Complete pipeline installation, repair, and maintenance for RO systems.",
        about: "Ultrafiltration (UF) systems provide physical filtration through hollow fiber membranes. Removes bacteria, viruses, and suspended solids without chemicals. Ideal for preprocessing before RO systems."
    },
    "Todi-I SS 25 Lph": {
        description: "Premium faucet installation and repair services with variety of designs available.",
        about: "Stainless steel 25 LPH water cooler with instant cooling technology. Features include SS304 body, LED display, and hot/cold water options. Perfect for offices, schools, and commercial establishments."
    },
    "Water Softener BFT": {
        description: "Authorized service for Aquaguard brand water purifiers and RO systems.",
        about: "BFT (Brine Float Technology) water softeners offer efficient hardness removal with minimal salt consumption. Automatic regeneration cycle ensures continuous soft water supply. Suitable for residential and light commercial use."
    },
    " Gravity Based UF Water Purifier": {
        description: "Installation, cleaning, leak-check and full maintenance service for gravity UF units.",
        about: "Gravity-based UF purifiers use hollow fiber membranes to filter water without electricity. Ideal for areas with irregular power supply. Removes bacteria and protozoa while retaining essential minerals."
    },
    "Twin Tank Softener": {
        description: "Professional servicing for Livpure RO systems with genuine spare parts.",
        about: "Twin tank softeners provide continuous soft water supply with overlapping regeneration cycles. One tank remains online while the other regenerates. Perfect for applications requiring uninterrupted soft water."
    },
    "Water Softener": {
        description: "Complete maintenance solutions for Pureit water purifiers.",
        about: "Standard water softeners use ion-exchange process to remove hardness minerals. Available in manual and automatic variants. Prevents scale buildup and extends the life of water heating appliances."
    },
    "AUTO BOOSTER PUMP": {
        description: "Authorized service center for Blue Star water cooling and purification systems.",
        about: "Automatic booster pumps maintain consistent water pressure in RO systems. Features include automatic on/off, dry-run protection, and quiet operation. Essential for multi-story buildings and low-pressure areas."
    },
    "Raindrop 150.LPH RO PLANT": {
        description: "Specialized repair and maintenance for Hitman RO water purifiers.",
        about: "Industrial-grade 150 LPH RO plant for large commercial applications. Features include pre-filtration, membrane protection, and automatic flush system. Suitable for hospitals, hotels, and manufacturing units."
    }
};

let currentLanguage = "en";

function normalizeText(text) {
    return text.replace(/\s+/g, " ").trim();
}

function translateText(text) {
    if (currentLanguage !== "gu") {
        return text;
    }
    const key = normalizeText(text);
    return translations.gu[key] || text;
}

function applyTranslations() {
    const allElements = document.querySelectorAll("body *:not(script):not(style)");

    allElements.forEach((element) => {
        if (element.children.length !== 0) {
            return;
        }

        const rawText = element.textContent;
        if (!rawText || !rawText.trim()) {
            return;
        }

        if (!element.dataset.enText) {
            element.dataset.enText = rawText;
        }

        if (currentLanguage === "en") {
            element.textContent = element.dataset.enText;
            return;
        }

        const translated = translations.gu[normalizeText(element.dataset.enText)];
        if (translated) {
            element.textContent = translated;
        }
    });

    const fields = document.querySelectorAll("input[placeholder], textarea[placeholder]");
    fields.forEach((field) => {
        if (!field.dataset.enPlaceholder) {
            field.dataset.enPlaceholder = field.placeholder;
        }
        field.placeholder = currentLanguage === "gu"
            ? (translations.gu[field.dataset.enPlaceholder] || field.dataset.enPlaceholder)
            : field.dataset.enPlaceholder;
    });

    const options = document.querySelectorAll("select option");
    options.forEach((option) => {
        if (!option.dataset.enText) {
            option.dataset.enText = option.textContent;
        }
        option.textContent = currentLanguage === "gu"
            ? (translations.gu[option.dataset.enText] || option.dataset.enText)
            : option.dataset.enText;
    });

    const langBtn = document.getElementById("langBtn");
    if (langBtn) {
        langBtn.textContent = currentLanguage === "gu" ? "English" : "ગુજરાતી";
    }
}

function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "gu" : "en";
    applyTranslations();
}

function toggleMobileMenu() {
    const navLinks = document.getElementById("navLinks");
    const navToggle = document.getElementById("navToggle");
    if (!navLinks || !navToggle) {
        return;
    }
    navLinks.classList.toggle("active");
    navToggle.classList.toggle("active");
}

function closeMobileMenu() {
    const navLinks = document.getElementById("navLinks");
    const navToggle = document.getElementById("navToggle");
    if (!navLinks || !navToggle) {
        return;
    }
    navLinks.classList.remove("active");
    navToggle.classList.remove("active");
}

function initNavbar() {
    const navbar = document.getElementById("navbar");
    if (!navbar) {
        return;
    }
    navbar.classList.add("active");

    const links = document.querySelectorAll("#navLinks a");
    links.forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });
}

/* ===== SERVICE POPUP FUNCTION ===== */
function initServicePopup() {
    const serviceCards = document.querySelectorAll(".card");
    const popupOverlay = document.getElementById("servicePopupOverlay");
    const popupTitle = document.getElementById("popupTitle");
    const popupAbout = document.getElementById("popupAbout");
    const popupDescription = document.getElementById("popupDescription");
    const popupImage = document.getElementById("popupImage");

    if (!popupOverlay || !popupTitle || !popupAbout || !popupDescription || !popupImage) {
        return;
    }

    serviceCards.forEach((card) => {
        card.addEventListener("click", () => {
            const title = card.querySelector("h3").innerText;
            const cardDescription = card.querySelector("p").innerText;
            const imageSrc = card.querySelector("img").src;

            // Get unique description and about from serviceDetails, or use card content as fallback
            const details = serviceDetails[title];
            
            popupTitle.innerText = title;
            popupAbout.innerText = details ? details.description : cardDescription;
            popupDescription.innerText = details ? details.about : cardDescription;
            popupImage.src = imageSrc;
            popupOverlay.classList.add("active");
        });
    });

    popupOverlay.addEventListener("click", function (event) {
        if (event.target === popupOverlay) {
            closeServicePopup();
        }
    });
}

function closeServicePopup() {
    const popupOverlay = document.getElementById("servicePopupOverlay");
    if (popupOverlay) {
        popupOverlay.classList.remove("active");
    }
}

window.toggleLanguage = toggleLanguage;
window.toggleMobileMenu = toggleMobileMenu;
window.closeServicePopup = closeServicePopup;
window.translateText = translateText;

document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initServicePopup();
    applyTranslations();
});
