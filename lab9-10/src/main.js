import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui'


// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  55,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(7,6,10);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true
document.body.appendChild(renderer.domElement);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(40,40),
  new THREE.MeshStandardMaterial({color: 0x453e3e, side: THREE.DoubleSide})
)
ground.receiveShadow = true
ground.rotation.x = -Math.PI / 2
scene.add(ground)


//add 3 objects
const sphere = new  THREE.Mesh (
  new THREE.SphereGeometry(1.3, 48, 32),
  new THREE.MeshStandardMaterial({color: 0x4dbbc7, roughness: 0.35})
)
sphere.castShadow = true
sphere.position.set(-3,1.3,0)

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(2,2,2),
  new THREE.MeshStandardMaterial({color: 0xe067d4, roughness: 0.5})
)
cube.castShadow = true
cube.position.set(0, 1, 1)

const torus = new THREE.Mesh(
  new THREE.TorusKnotGeometry(0.8, 0.3,120,16),
  new THREE.MeshStandardMaterial({color: 0xdce067, roughness: 0.5})
)
torus.castShadow = true
torus.position.set(3, 1.5, 0)

scene.add(sphere, cube, torus)

const ambientLight = new THREE.AmbientLight (0xffffff, 0.5)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xffffff, 2)
directionalLight.castShadow = true
directionalLight.position.set(6,9,5)
scene.add(directionalLight)

directionalLight.shadow.bias = -0.0001
directionalLight.shadow.mapSize.set(2048, 2048)

const pointLight = new THREE.PointLight(0xff0000, 50) //red color
pointLight.position.set(-4, 4, 4)
scene.add(pointLight)

const pointHelper = new THREE.Mesh(
  new THREE.SphereGeometry(0.15, 16, 8),
  new THREE.MeshBasicMaterial({color: 0xde8619})
)
pointHelper.position.copy(pointLight.position)
scene.add(pointHelper)

const geo = new THREE.SphereGeometry(1, 244, 16)

const flatSphere = new THREE.Mesh(
  geo,
  new THREE.MeshStandardMaterial({
    color: 0x2f9644,
    flatShading: true
  })
)
flatSphere.castShadow= true
flatSphere.position.set (-3,1,4)

const lamberSphere = new THREE.Mesh ( geo,
  new THREE.MeshLambertMaterial ({color: 0x2f9644})
)
lamberSphere.castShadow = true
lamberSphere.position.set(0,1,4)

const phongSphere = new THREE.Mesh(geo,
  new THREE.MeshPhongMaterial({
  color: 0x2f9644,
  specular: 0xffffff,
  shininess: 60
})
)
phongSphere.castShadow = true
phongSphere.position.set(3,1,4)

scene.add(flatSphere, lamberSphere, phongSphere)


const spot = new THREE.SpotLight(0x0000ff, 150)
spot.position.set(-6,8,-4)
spot.castShadow = true

spot.angle = Math.PI / 6
spot.penumbra = 0.2
spot.shadow.bias = -0.0001


scene.add(spot)

const spotHelper = new THREE.CameraHelper(spot.shadow.camera)
scene.add(spotHelper)

//4 lights : ampient, directional, point, spot, add gui

const controls = new OrbitControls(camera, renderer.domElement)


const gui = new GUI()

// Ambient Light
const ambientFolder = gui.addFolder('Ambient Light')

ambientFolder.add(ambientLight, 'intensity', 0, 2)

// Directional Light
const directionalFolder = gui.addFolder('Directional Light')

directionalFolder.add(directionalLight, 'intensity', 0, 10)
directionalFolder.add(directionalLight.position, 'x', -10, 10)
directionalFolder.add(directionalLight.position, 'y', 0, 15)
directionalFolder.add(directionalLight.position, 'z', -10, 10)

// Point Light
const pointFolder = gui.addFolder('Point Light')

pointFolder.add(pointLight, 'intensity', 0, 200)
pointFolder.add(pointLight.position, 'x', -10, 10)
pointFolder.add(pointLight.position, 'y', 0, 15)
pointFolder.add(pointLight.position, 'z', -10, 10)

// Spot Light
const spotFolder = gui.addFolder('Spot Light')

spotFolder.add(spot, 'intensity', 0, 300)
spotFolder.add(spot.position, 'x', -10, 10)
spotFolder.add(spot.position, 'y', 0, 15)
spotFolder.add(spot.position, 'z', -10, 10)
spotFolder.add(spot, 'angle', 0.1, Math.PI / 2)
spotFolder.add(spot, 'penumbra', 0, 1)


function animate() {
  requestAnimationFrame(animate);
  controls.update();
  pointHelper.position.copy(pointLight.position);
  renderer.render(scene, camera);
  spotHelper.update();
}

animate();

