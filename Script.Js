const ctx = document.getElementById('techChart').getContext('2d');

const techChart = new Chart(ctx, {
    type: 'pie',
    data: {
        labels: ['Python', 'C#', 'Flutter', 'C++', 'JavaScript', 'html/css'],
        datasets: [{
            data: [2, 3, 2, 4, 5, 6],
            backgroundColor: [
                '#FFD43B',
                '#9B4F96',
                '#02569B',
                '#249544',
                '#e70027',
                '#da7351'
            ],
            borderWidth: 6,
            borderColor: '#0000'
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
            }
        },
        onClick: (event, activeElements) => {
            if (activeElements.length > 0) {
                const clickedIndex = activeElements[0].index;
                const selectedTech = techChart.data.labels[clickedIndex].toLowerCase();
                filterProjects(selectedTech);
            }
        }
    }
});

/*function filterProjects(tech) {
    const allCards = document.querySelectorAll('.project-card');
    const resetBtn = document.getElementById('resetFilterBtn');

    allCards.forEach(card => {
        let targetClass = tech === 'c#' ? 'csharp-project' : `${tech}-project`;

        if (card.classList.contains(targetClass)) {
            // Bootstrap grid yapısını korumak için d-none sınıfını kaldırıyoruz
            card.classList.remove('d-none');
        } else {
            // Gizlenen kartın yer kaplamaması için Bootstrap'in d-none sınıfını ekliyoruz
            card.classList.add('d-none');
        }
    });

    if (resetBtn) {
        resetBtn.classList.remove('d-none');
    }
}*/

/*function resetFilter() {
    const allCards = document.querySelectorAll('.project-card');
    const resetBtn = document.getElementById('resetFilterBtn');

    allCards.forEach(card => {
        // Tüm kartlardaki d-none sınıfını kaldırıp hepsini görünür yapıyoruz
        card.classList.remove('d-none');
    });

    if (resetBtn) {
        resetBtn.classList.add('d-none');
    }
}*/

// Mobilde alt menüleri tıklayınca aç/kapat (masaüstünde hover çalışmaya devam eder)
document.querySelectorAll('.sub-dropdown > .sub-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
        if (window.innerWidth < 992) {
            var parent = btn.parentElement;
            document.querySelectorAll('.sub-dropdown.open').forEach(function (el) {
                if (el !== parent) el.classList.remove('open');
            });
            parent.classList.toggle('open');
        }
    });
});