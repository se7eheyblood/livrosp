let pageFlip;

document.addEventListener('DOMContentLoaded', function() {
    const bookElement = document.getElementById('book');

    pageFlip = new St.PageFlip(
        bookElement,
        {
            width: 450,
            height: 600,
            size: 'stretch',
            minWidth: 300,
            maxWidth: 500,
            minHeight: 400,
            maxHeight: 700,
            maxShadowOpacity: 0.5,
            showCover: true,         // ATIVADO: Faz a capa ficar centralizada e sozinha como um livro fechado
            drawShadow: true,
            useMouseEvents: false,   // DESATIVADO: Impede que a ponta da página levante no hover
            mobileScrollSupport: false
        }
    );

    // Carrega as páginas do livro
    pageFlip.loadFromHTML(document.querySelectorAll('.page'));

    // --- LÓGICA DE CLICAR E ARRASTAR (DRAG) ---
    let isDragging = false;
    let startX = 0;

    bookElement.addEventListener('mousedown', function(e) {
        isDragging = true;
        startX = e.clientX;
    });

    window.addEventListener('mouseup', function(e) {
        if (!isDragging) return;
        
        let diffX = e.clientX - startX;
        
        // Se arrastar mais de 40px segurando o clique, folheia
        if (diffX < -40) {
            pageFlip.flipNext(); // Arrastou para a esquerda -> Avança
        } else if (diffX > 40) {
            pageFlip.flipPrev(); // Arrastou para a direita -> Volta
        }

        isDragging = false;
    });

    // Suporte para Touch (Celular/Tablet)
    bookElement.addEventListener('touchstart', function(e) {
        isDragging = true;
        startX = e.touches[0].clientX;
    });

    window.addEventListener('touchend', function(e) {
        if (!isDragging) return;
        
        let endX = e.changedTouches[0].clientX;
        let diffX = endX - startX;

        if (diffX < -40) {
            pageFlip.flipNext();
        } else if (diffX > 40) {
            pageFlip.flipPrev();
        }

        isDragging = false;
    });
});

// Navegação do Menu Superior
function irParaPagina(numeroPagina) {
    if (pageFlip) {
        pageFlip.turnToPage(numeroPagina);
    }
}