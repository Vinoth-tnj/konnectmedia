/* ==========================================================================
   Konnect Media - script.js
   Interactive functionality: mobile menu, service toggles, consultation form & WhatsApp Widget
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
        lucide.createIcons();
    }

    /* 1. Mobile Menu Toggle */
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    /* 2. Service Option Selection Toggles */
    initServiceSelection();

    /* 3. Contact / Consultation Form Submission */
    initContactForm();

    /* 4. Floating WhatsApp Widget Feature */
    initWhatsAppWidget();

    /* 5. Smooth Scroll for Anchor Links */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

/* Service Option Selection Toggles */
function initServiceSelection() {
    const serviceOptions = document.querySelectorAll('.calc-opt');

    serviceOptions.forEach(opt => {
        const checkbox = opt.querySelector('.service-check');
        const checkBoxDiv = opt.querySelector('.check-box');
        const checkIcon = opt.querySelector('.check-icon');

        opt.addEventListener('click', (e) => {
            e.preventDefault();
            if (checkbox) {
                checkbox.checked = !checkbox.checked;
            }

            if (checkbox && checkbox.checked) {
                opt.classList.add('border-[#FF2A3F]', 'bg-[#FF2A3F]/10');
                if (checkBoxDiv) checkBoxDiv.classList.add('bg-[#FF2A3F]', 'border-[#FF2A3F]');
                if (checkIcon) checkIcon.classList.remove('hidden');
            } else {
                opt.classList.remove('border-[#FF2A3F]', 'bg-[#FF2A3F]/10');
                if (checkBoxDiv) checkBoxDiv.classList.remove('bg-[#FF2A3F]', 'border-[#FF2A3F]');
                if (checkIcon) checkIcon.classList.add('hidden');
            }
        });
    });
}

/* Contact Lead Form Submission (Email + WhatsApp Notification) */
function initContactForm() {
    const form = document.getElementById('quote-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const selectedServices = [];
        document.querySelectorAll('.service-check:checked').forEach(input => {
            selectedServices.push(input.value);
        });
        const servicesText = selectedServices.length > 0 ? selectedServices.join(', ') : 'None selected';

        const nameInput = document.getElementById('client-name');
        const mobileInput = document.getElementById('client-mobile');
        const emailInput = document.getElementById('client-email');
        const commentsInput = document.getElementById('client-comments');

        const clientName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'N/A';
        const clientMobile = mobileInput && mobileInput.value.trim() ? mobileInput.value.trim() : 'N/A';
        const clientEmail = emailInput && emailInput.value.trim() ? emailInput.value.trim() : 'Not provided';
        const clientComments = commentsInput && commentsInput.value.trim() ? commentsInput.value.trim() : 'None';

        const targetEmail = 'konnectmedia.thiruvarur@gmail.com';
        const targetWhatsapp = '9363092948';

        const emailParams = {
            to_email: targetEmail,
            from_name: clientName,
            mobile_number: clientMobile,
            from_email: clientEmail,
            comments: clientComments,
            services: servicesText
        };

        if (typeof emailjs !== 'undefined') {
            emailjs.send('service_0gsb0fa', 'template_gvu0j4p', emailParams)
                .then(response => {
                    console.log('Email sent successfully!', response.status, response.text);
                }, error => {
                    console.error('EmailJS failed:', error);
                });
        }

        const waMessage =
`🚀 *New Consultation Request - Konnect Media*

👤 *Name:* ${clientName}
📱 *Mobile:* ${clientMobile}
✉️ *Email:* ${clientEmail}

📌 *Selected Services:* ${servicesText}
💬 *Comments:* ${clientComments}`;

        const waUrl = `https://wa.me/${targetWhatsapp}?text=${encodeURIComponent(waMessage)}`;

        const successAlert = document.getElementById('form-success');
        if (successAlert) {
            successAlert.classList.remove('hidden');
            successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        window.open(waUrl, '_blank');

        setTimeout(() => {
            form.reset();
            document.querySelectorAll('.calc-opt').forEach(opt => {
                const chk = opt.querySelector('.service-check');
                const box = opt.querySelector('.check-box');
                const icon = opt.querySelector('.check-icon');
                if (chk) chk.checked = false;
                opt.classList.remove('border-[#FF2A3F]', 'bg-[#FF2A3F]/10');
                if (box) box.classList.remove('bg-[#FF2A3F]', 'border-[#FF2A3F]');
                if (icon) icon.classList.add('hidden');
            });
        }, 1000);
    });
}

/* WhatsApp Widget Functionality */
function initWhatsAppWidget() {
    const floatBtn = document.getElementById('wa-float-btn');
    const popup = document.getElementById('wa-popup');
    const closeBtn = document.getElementById('wa-close');
    const chatBtn = document.getElementById('wa-chat-btn');
    const widget = document.getElementById('whatsapp-widget');

    if (!floatBtn || !popup) return;

    const togglePopup = () => {
        const isHidden = popup.classList.contains('hidden');
        if (isHidden) {
            popup.classList.remove('hidden');
            setTimeout(() => {
                popup.classList.remove('opacity-0', 'translate-y-4');
                popup.classList.add('opacity-100', 'translate-y-0');
            }, 10);
        } else {
            popup.classList.remove('opacity-100', 'translate-y-0');
            popup.classList.add('opacity-0', 'translate-y-4');
            setTimeout(() => {
                popup.classList.add('hidden');
            }, 300);
        }
    };

    floatBtn.addEventListener('click', togglePopup);

    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            togglePopup();
        });
    }

    document.addEventListener('click', (e) => {
        if (widget && !widget.contains(e.target) && !popup.classList.contains('hidden')) {
            togglePopup();
        }
    });

    if (chatBtn) {
        chatBtn.addEventListener('click', () => {
            const phoneNumber = '9363092948';
            const message = encodeURIComponent('Hi Konnect Media, I would like to enquire about your AI Video Generation and IT & Digital Services.');
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
            window.open(whatsappUrl, '_blank');
        });
    }
}