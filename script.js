let kosar = [];

const kosarLink = document.querySelector('a[href="#kosar"]');
const termekKartyak = document.querySelectorAll('.termek');
const kosarAblak = document.getElementById('kosar-ablak');
const kosarLista = document.getElementById('kosar-lista');
const kosarVegosszeg = document.getElementById('kosar-vegosszeg');
const bezarGomb = document.getElementById('kosar-bezar');
const uritGomb = document.getElementById('kosar-urit');
const kosarFolytatasGomb = document.getElementById('kosar-folytatas');
const kosarOsszegSor = document.querySelector('.kosar-osszeg');

const rendelesInditasGomb = document.getElementById('rendeles-inditas');
const rendelesUrlap = document.getElementById('rendeles-urlap');
const rendelesVisszajelzes = document.getElementById('rendeles-visszajelzes');

const lebegosKosar = document.getElementById('lebegos-kosar');
const lebegosKosarSzam = document.getElementById('lebegos-kosar-szam');


function osszesDarabFrissites() {
    let osszesDarab = 0;
    kosar.forEach(function(termek) {
        osszesDarab += termek.mennyiseg;
    });
    kosarLink.textContent = `Kosár (${osszesDarab})`;

    if (lebegosKosar && lebegosKosarSzam) {
        lebegosKosarSzam.textContent = osszesDarab;
        if (osszesDarab > 0) {
            lebegosKosar.classList.remove('rejtett');
            lebegosKosar.classList.remove('pattan');
            void lebegosKosar.offsetWidth;
            lebegosKosar.classList.add('pattan');
        } else {
            lebegosKosar.classList.add('rejtett');
        }
    }
}

termekKartyak.forEach(function(kartya) {
    const minuszGomb = kartya.querySelector('.db-minusz');
    const pluszGomb = kartya.querySelector('.db-plusz');
    const dbMezo = kartya.querySelector('.db-ertek');
    const kosarbaGomb = kartya.querySelector('.kosarba-gomb');

    minuszGomb.addEventListener('click', function() {
        let ertek = parseInt(dbMezo.value) || 1;
        if (ertek > 1) {
            dbMezo.value = ertek - 1;
        }
    });

    pluszGomb.addEventListener('click', function() {
        let ertek = parseInt(dbMezo.value) || 1;
        if (ertek < 99) {
            dbMezo.value = ertek + 1;
        }
    });

    kosarbaGomb.addEventListener('click', function() {
        const nev = kartya.querySelector('h3').textContent;
        const arSzoveg = kartya.querySelector('strong').textContent;
        const ar = parseInt(arSzoveg.replace(/\D/g, ''));
        let mennyiseg = parseInt(dbMezo.value) || 1;
        if (mennyiseg < 1) mennyiseg = 1;

        const letezoTermek = kosar.find(function(t) {
            return t.nev === nev;
        });

        if (letezoTermek) {
            letezoTermek.mennyiseg += mennyiseg;
        } else {
            kosar.push({ nev: nev, ar: ar, mennyiseg: mennyiseg });
        }

        osszesDarabFrissites();
        dbMezo.value = 1;

        const eredetiSzoveg = kosarbaGomb.textContent;
        kosarbaGomb.textContent = 'Kosárban ✓';
        kosarbaGomb.disabled = true;

        setTimeout(function() {
            kosarbaGomb.textContent = eredetiSzoveg;
            kosarbaGomb.disabled = false;
        }, 900);
    });
});

kosarLink.addEventListener('click', function(esemeny) {
    esemeny.preventDefault();
    kosarFrissites();
    kosarAblak.classList.remove('rejtett');
});

function kosarBezaras() {
    kosarAblak.classList.add('rejtett');
    rendelesVisszajelzes.classList.add('rejtett');
    rendelesUrlap.classList.add('rejtett');
}

bezarGomb.addEventListener('click', kosarBezaras);
kosarFolytatasGomb.addEventListener('click', kosarBezaras);

kosarAblak.addEventListener('click', function(esemeny) {
    if (esemeny.target === kosarAblak) {
        kosarBezaras();
    }
});

uritGomb.addEventListener('click', function() {
    kosar = [];
    osszesDarabFrissites();
    kosarFrissites();
});

function kosarFrissites() {
    kosarLista.innerHTML = '';

    if (kosar.length === 0) {
        kosarLista.innerHTML = '<li style="justify-content: center; color: #666; border-bottom: none; padding: 20px 0;">A kosarad jelenleg üres.</li>';
        kosarVegosszeg.textContent = '0 Ft';
        kosarOsszegSor.classList.add('rejtett');
        uritGomb.classList.add('rejtett');
        rendelesInditasGomb.classList.add('rejtett');
        rendelesUrlap.classList.add('rejtett');
        rendelesUrlap.reset();
        kosarFolytatasGomb.classList.remove('rejtett');
        return;
    }

    kosarOsszegSor.classList.remove('rejtett');
    uritGomb.classList.remove('rejtett');
    if (rendelesUrlap.classList.contains('rejtett') && rendelesVisszajelzes.classList.contains('rejtett')) {
        rendelesInditasGomb.classList.remove('rejtett');
    }
    kosarFolytatasGomb.classList.add('rejtett');

    let osszeg = 0;

    kosar.forEach(function(termek, index) {
        const reszosszeg = termek.ar * termek.mennyiseg;
        osszeg += reszosszeg;

        const li = document.createElement('li');
        li.innerHTML = `
            <div class="kosar-sor-bal">
                <span>${termek.nev}</span>
                <small>${termek.ar.toLocaleString('hu-HU')} Ft / db</small>
            </div>
            <div class="kosar-sor-jobb">
                <div class="mennyiseg-vezerlo">
                    <button type="button" class="mennyiseg-gomb minusz">−</button>
                    <span>${termek.mennyiseg}</span>
                    <button type="button" class="mennyiseg-gomb plusz">+</button>
                </div>
                <strong>${reszosszeg.toLocaleString('hu-HU')} Ft</strong>
                <button type="button" class="torol-gomb" title="Törlés">&times;</button>
            </div>
        `;

        li.querySelector('.minusz').addEventListener('click', function() {
            if (termek.mennyiseg > 1) {
                termek.mennyiseg--;
            } else {
                kosar.splice(index, 1);
            }
            osszesDarabFrissites();
            kosarFrissites();
        });

        li.querySelector('.plusz').addEventListener('click', function() {
            termek.mennyiseg++;
            osszesDarabFrissites();
            kosarFrissites();
        });

        li.querySelector('.torol-gomb').addEventListener('click', function() {
            kosar.splice(index, 1);
            osszesDarabFrissites();
            kosarFrissites();
        });

        kosarLista.appendChild(li);
    });

    kosarVegosszeg.textContent = `${osszeg.toLocaleString('hu-HU')} Ft`;
}

rendelesInditasGomb.addEventListener('click', function() {
    if (kosar.length === 0) {
        alert('Előbb tegyél legalább egy terméket a kosárba!');
        return;
    }
    rendelesUrlap.classList.remove('rejtett');
    rendelesInditasGomb.classList.add('rejtett');
});

rendelesUrlap.addEventListener('submit', function(esemeny) {
    esemeny.preventDefault();

    const kuldesGomb = rendelesUrlap.querySelector('.kuldes-gomb');
    if (kuldesGomb.disabled) return;

    kuldesGomb.disabled = true;
    kuldesGomb.textContent = 'Küldés...';

    const nev = document.getElementById('rendelo-nev').value;
    const email = document.getElementById('rendelo-email').value;
    const telefon = document.getElementById('rendelo-telefon').value;
    const cim = document.getElementById('rendelo-cim').value;

    let rendelesSzoveg = 'Megrendelt termékek:\n';
    let osszeg = 0;

    kosar.forEach(function(termek) {
        const reszosszeg = termek.ar * termek.mennyiseg;
        osszeg += reszosszeg;
        rendelesSzoveg += `- ${termek.nev}: ${termek.mennyiseg} db (${reszosszeg.toLocaleString('hu-HU')} Ft)\n`;
    });

    rendelesSzoveg += `\nVégösszeg: ${osszeg.toLocaleString('hu-HU')} Ft`;

    const scriptUrl = 'https://script.google.com/macros/s/AKfycbwI5_n40TobywSXjHu6kZ2gjw8cvj_8dL2cJfgh9u5YYNeZlsrg7AKEOcJew-FRnyWR9Q/exec';

    fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
            nev: nev,
            email: email,
            telefon: telefon,
            cim: cim,
            rendelesSzoveg: rendelesSzoveg
        })
    })
    .then(function() {
        rendelesUrlap.classList.add('rejtett');
        rendelesVisszajelzes.textContent = `Köszönjük, ${nev}! A rendelésedet rögzítettük, hamarosan felvesszük veled a kapcsolatot a(z) ${email} címen.`;
        rendelesVisszajelzes.classList.remove('rejtett');

        kosar = [];
        osszesDarabFrissites();
        kosarFrissites();
        rendelesUrlap.reset();

        kuldesGomb.disabled = false;
        kuldesGomb.textContent = 'Rendelés véglegesítése';
    })
    .catch(function(hiba) {
        console.error('Hiba a küldés során:', hiba);
        alert('Sajnos hiba történt a rendelés elküldésekor. Próbáld újra később!');
        kuldesGomb.disabled = false;
        kuldesGomb.textContent = 'Rendelés véglegesítése';
    });
});

const menuGomb = document.getElementById('menu-gomb');
const foNav = document.getElementById('fo-nav');

if (menuGomb && foNav) {
    menuGomb.addEventListener('click', function() {
        foNav.classList.toggle('nyitva');
        menuGomb.textContent = foNav.classList.contains('nyitva') ? '✕' : '☰';
    });

    foNav.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            foNav.classList.remove('nyitva');
            menuGomb.textContent = '☰';
        });
    });
}

if (lebegosKosar) {
    lebegosKosar.addEventListener('click', function() {
        kosarFrissites();
        kosarAblak.classList.remove('rejtett');
    });
}
