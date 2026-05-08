import * as THREE from 'three';
import { gsap } from 'gsap';

// Scene Setup
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

camera.position.z = 5;

// Load Assets
const textureLoader = new THREE.TextureLoader();
const sunTexture = textureLoader.load('/sunglasses.png');
const prismTexture = textureLoader.load('/prism-bg.png');

// Create Sunglasses Plane
const geometry = new THREE.PlaneGeometry(6, 4);
const material = new THREE.MeshBasicMaterial({ 
    map: sunTexture, 
    transparent: true,
    side: THREE.DoubleSide
});
const sunglasses = new THREE.Mesh(geometry, material);
scene.add(sunglasses);

// Add light rays (simulated with planes)
const rayCount = 5;
const rays = [];
for (let i = 0; i < rayCount; i++) {
    const rayGeo = new THREE.PlaneGeometry(0.1, 10);
    const rayMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(`hsl(${i * 40}, 100%, 70%)`),
        transparent: true,
        opacity: 0.1,
        blending: THREE.AdditiveBlending
    });
    const ray = new THREE.Mesh(rayGeo, rayMat);
    ray.position.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, -2);
    ray.rotation.z = Math.random() * Math.PI;
    scene.add(ray);
    rays.push(ray);
}

// Custom Cursor
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

window.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.3,
        ease: 'power2.out'
    });
    gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
    });

    // Parallax effect for sunglasses
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    
    gsap.to(sunglasses.rotation, {
        y: x * 0.5,
        x: -y * 0.5,
        duration: 1,
        ease: 'power2.out'
    });
});

// Animation Loop
let time = 0;
function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    // Weightless float
    sunglasses.position.y = Math.sin(time) * 0.1;
    sunglasses.rotation.z = Math.cos(time * 0.5) * 0.05;

    // Animate rays
    rays.forEach((ray, i) => {
        ray.position.x += Math.sin(time + i) * 0.005;
        ray.opacity = 0.1 + Math.sin(time * 2 + i) * 0.05;
    });

    renderer.render(scene, camera);
}

animate();

// Background color shift on hover (simulated by checking distance to center)
window.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));
    
    if (dist < 200) {
        document.body.style.backgroundColor = '#F0EAD6'; // Subtle tint shift
    } else {
        document.body.style.backgroundColor = '#F9F9F7';
    }
});

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
});

// Initial Entrance Animation
gsap.from('.headline', {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: 'power4.out',
    delay: 0.5
});

gsap.from('.headline-overlay', {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: 'power4.out',
    delay: 0.7
});

gsap.from(sunglasses.scale, {
    x: 0,
    y: 0,
    duration: 2,
    ease: 'elastic.out(1, 0.75)',
    delay: 1
});
