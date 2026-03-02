document.addEventListener('DOMContentLoaded', () => {

    // 1. Intersection Observer for Scroll Animations
    const observeElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, { threshold: 0.15 });

    observeElements.forEach(el => observer.observe(el));


    // 2. Multi-Color Text Logic
    // This finds all elements with the 'multi-color' class and gives different colors to each word
    const multiColorElements = document.querySelectorAll('.multi-color');

    multiColorElements.forEach(element => {
        // Exclude elements that have icons inside (like in Navbar or Feature cards) to avoid messing up HTML
        const hasHtmlTags = /<[a-z][\s\S]*>/i.test(element.innerHTML);

        if (!hasHtmlTags) {
            const text = element.innerText;
            const words = text.split(' ');

            const newHtml = words.map((word, index) => {
                // generate a color class cycle from 0 to 7
                const colorClass = `color-${index % 8}`;
                return `<span class="${colorClass}">${word}</span>`;
            }).join(' ');

            element.innerHTML = newHtml;
        } else {
            // If it has HTML (like icons), only process text nodes (simple implementation: skip or specialized handler)
            // For simplicity, we manually wrap headers that have icons or avoid processing them.
            // But we applied multi-color to pure text headings mostly.
        }
    });

    // 3. Smooth Scroll for Navbar Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Form Submission Logic
    const admissionForm = document.getElementById('admissionForm');
    if (admissionForm) {
        admissionForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Stop page reload

            // Get values
            const studentName = document.getElementById('student_name').value;
            const guardianName = document.getElementById('guardian_name').value;

            // Use Sweet Alert for a beautiful response
            Swal.fire({
                title: 'جزاک اللہ!',
                text: `${studentName} بنت ${guardianName} کا آن لائن داخلہ فارم کامیابی سے موصول ہو گیا ہے۔ ہم جلد آپ سے رابطہ کریں گے۔`,
                icon: 'success',
                confirmButtonText: 'ٹھیک ہے',
                confirmButtonColor: '#065f46'
            }).then(() => {
                // Reset form after successful submission
                admissionForm.reset();
            });
        });
    }

    console.log("Website initialized successfully with 3D animations, colored words and Form handling.");
});
