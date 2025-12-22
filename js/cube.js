import * as THREE from "three";

const scene = new THREE.Scene();

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

// static camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

const renderer = new THREE.WebGLRenderer({
  alpha: true,
  preserveDrawingBuffer: true,
});
renderer.setSize(500, 500);
document.body.appendChild(renderer.domElement);
renderer.domElement.style.position = "fixed";
renderer.domElement.style.right = "20px";
renderer.domElement.style.top = "20px";
renderer.domElement.style.zIndex = "50";

const picFrame = document.createElement("img");

picFrame.style.position = "fixed";
picFrame.style.right = "20px";
picFrame.style.top = "20px";
picFrame.style.width = "500px";
picFrame.style.height = "500px";
picFrame.style.pointerEvents = "none";
picFrame.style.zIndex = "51";

picFrame.src = "assets/pic-frame.png";

document.body.appendChild(picFrame);

// draw image to context (assets/evil.jpg)

const loader = new THREE.TextureLoader();
const texture = loader.load("assets/evil.jpg");

const evelyn = loader.load("assets/evelyn.webp");

const geometry = new THREE.BoxGeometry(1, 1, 1);
// red
const material = [
  new THREE.MeshBasicMaterial({ map: texture }),
  new THREE.MeshBasicMaterial({ map: texture }),
  new THREE.MeshBasicMaterial({ map: evelyn }),
  new THREE.MeshBasicMaterial({ map: texture }),
  new THREE.MeshBasicMaterial({ map: texture }),
  new THREE.MeshBasicMaterial({ map: texture }),
];
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

camera.position.z = 2;

let speed = 0.01;

renderer.domElement.addEventListener("click", (event) => {
  cube.material.wireframe = !cube.material.wireframe;

  if (speed === 0.01) {
    speed = 0.05;
  } else {
    speed = 0.01;
  }
});

let currentTime = 0;
let lastTime = 0;
let delta = 0;

async function animate() {
  // lock to 30 fps
  currentTime = performance.now();

  if (currentTime - lastTime < 33) {
    requestAnimationFrame(animate);
    return;
  }
  delta = currentTime - lastTime;
  lastTime = currentTime;
  cube.rotation.x += speed * (delta / 16);
  cube.rotation.y += speed * (delta / 16);

  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);
