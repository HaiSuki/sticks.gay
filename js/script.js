 import * as THREE from "three";

const scene = new THREE.Scene(
    
);


// static camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
    alpha: true,
    preserveDrawingBuffer: true,
});
renderer.setSize(500, 500);
document.body.appendChild(renderer.domElement);
renderer.domElement.style.position = "fixed";
renderer.domElement.style.right = "20px";
renderer.domElement.style.top = "20px";

const picFrame = document.createElement("img")

picFrame.style.position = "fixed";
picFrame.style.right = "20px";
picFrame.style.top = "20px";
picFrame.style.width = "500px";
picFrame.style.height = "500px";
picFrame.style.pointerEvents = "none";

picFrame.src = "assets/pic-frame.png"

document.body.appendChild(picFrame);

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
// red
const material = new THREE.MeshBasicMaterial( { color: 0xff0000 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

camera.position.z = 2;

const speed = 0.01;



// on cube click, set wireframe
renderer.domElement.addEventListener("click", (event) => {
    cube.material.wireframe = !cube.material.wireframe;

    if (speed === 0.01) {
        speed = 0.05;
    } else {
        speed = 0.01;
    }
});

function animate() {
  cube.rotation.x += speed;
  cube.rotation.y += speed;


  const time = Date.now() * 0.001;
  const r = ( Math.sin( time ) * 0.5 + 0.5 ) * 255;
  const g = ( Math.sin( time + 2 ) * 0.5 + 0.5 ) * 255;
  const b = ( Math.sin( time + 4 ) * 0.5 + 0.5 ) * 255;
  cube.material.color.setRGB( r / 255, g / 255, b / 255 );


  renderer.render( scene, camera );
}
renderer.setAnimationLoop( animate );