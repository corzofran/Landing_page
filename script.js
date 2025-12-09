window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const botonMenu = document.getElementById('navToggle');
const menuNavegacion = document.querySelector('.nav-menu');

if (botonMenu) {
    botonMenu.addEventListener('click', function() {
        menuNavegacion.classList.toggle('active');
    });
}

const enlacesInternos = document.querySelectorAll('a[href^="#"]');

enlacesInternos.forEach(function(enlace) {
    enlace.addEventListener('click', function(evento) {
        evento.preventDefault();
        
        const destino = this.getAttribute('href');
        const seccionDestino = document.querySelector(destino);
        
        if (seccionDestino) {
            const posicion = seccionDestino.offsetTop - 70;
            
            window.scrollTo({
                top: posicion,
                behavior: 'smooth'
            });
        }
    });
});

function cargarComentarios() {
    const contenedor = document.getElementById('comments-container');
    
    if (!contenedor) {
        return;
    }
    
    contenedor.innerHTML = '<p class="loading">Cargando comentarios</p>';
    
    fetch('https://jsonplaceholder.typicode.com/posts/1/comments')
        .then(function(respuesta) {
            return respuesta.json();
        })
        .then(function(comentarios) {
            contenedor.innerHTML = '';
            
            comentarios.forEach(function(comentario) {
                const tarjetaComentario = document.createElement('div');
                tarjetaComentario.classList.add('comment-card');
                
                tarjetaComentario.innerHTML = `
                    <h4>${comentario.name}</h4>
                    <p style="color: #6b7280; font-size: 0.9em; margin-bottom: 10px;">
                        <strong>Email:</strong> ${comentario.email}
                    </p>
                    <p>${comentario.body}</p>
                `;
                
                contenedor.appendChild(tarjetaComentario);
            });
            
            console.log('✅ Comentarios cargados: ' + comentarios.length + ' comentarios');
        })
        .catch(function(error) {
            console.error('❌ Error al cargar comentarios:', error);
            contenedor.innerHTML = '<p class="error">❌ No se pudieron cargar los comentarios</p>';
        });
}

function cargarFotos() {
    const contenedor = document.getElementById('photos-container');
    
    if (!contenedor) {
        return;
    }
    
    contenedor.innerHTML = '<p class="loading">Cargando galería</p>';
    
    fetch('https://jsonplaceholder.typicode.com/albums/1/photos')
        .then(function(respuesta) {
            return respuesta.json();
        })
        .then(function(fotos) {
            contenedor.innerHTML = '';
            
            const primerasSeisFotos = fotos.slice(0, 6);
            
            primerasSeisFotos.forEach(function(foto) {
                const tarjetaFoto = document.createElement('div');
                tarjetaFoto.classList.add('photo-card');
                
                tarjetaFoto.innerHTML = `
                    <img src="${foto.thumbnailUrl}" 
                         alt="${foto.title}" 
                         loading="lazy">
                    <p>${foto.title}</p>
                `;
                
                contenedor.appendChild(tarjetaFoto);
            });
            
            console.log('✅ Fotos cargadas: ' + primerasSeisFotos.length + ' fotos');
        })
        .catch(function(error) {
            console.error('❌ Error al cargar fotos:', error);
            contenedor.innerHTML = '<p class="error">❌ No se pudieron cargar las fotos</p>';
        });
}

function cargarPosts() {
    const contenedor = document.getElementById('posts-container');
    
    if (!contenedor) {
        return;
    }
    
    contenedor.innerHTML = '<p class="loading">Cargando artículos</p>';
    
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
        .then(function(respuesta) {
            return respuesta.json();
        })
        .then(function(posts) {
            contenedor.innerHTML = '';
            
            posts.forEach(function(post) {
                const tarjetaPost = document.createElement('div');
                tarjetaPost.classList.add('post-card');
                
                tarjetaPost.innerHTML = `
                    <h3>${post.title}</h3>
                    <p>
                        <strong>ID:</strong> ${post.id} | 
                        <strong>Usuario:</strong> ${post.userId}
                    </p>
                    <p style="margin-top: 15px; color: #6b7280;">
                        ${post.body}
                    </p>
                `;
                
                contenedor.appendChild(tarjetaPost);
            });
            
            console.log('✅ Posts cargados: ' + posts.length + ' artículos');
        })
        .catch(function(error) {
            console.error('❌ Error al cargar posts:', error);
            contenedor.innerHTML = '<p class="error">❌ No se pudieron cargar los artículos</p>';
        });
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Página cargada - Iniciando obtención de datos...');
    
    cargarComentarios();
    cargarFotos();
    cargarPosts();
});

const botonCargarDatos = document.getElementById('loadDataBtn');

if (botonCargarDatos) {
    botonCargarDatos.addEventListener('click', function() {
        console.log('🔄 Recargando todos los datos...');
        
        cargarComentarios();
        cargarFotos();
        cargarPosts();
    });
}