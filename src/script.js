import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'

const canvas = document.querySelector('.webgl')
const scene = new THREE.Scene()
const gui = new dat.GUI()

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.5, 64, 64),
  new THREE.MeshStandardMaterial({ color: 0x0077ff })
)
sphere.castShadow = true

const plane = new THREE.Mesh(
  new THREE.PlaneGeometry(5, 5),
  new THREE.MeshStandardMaterial({ color: 0xdddddd }) // lighter board color
)
plane.rotation.x = -Math.PI * 0.5
plane.position.y = -0.5
plane.receiveShadow = true

scene.add(sphere, plane)

const ambient = new THREE.AmbientLight(0xffffff, 0.3)
scene.add(ambient)

const pointLight = new THREE.PointLight(0xff8844, 1, 100)
pointLight.position.set(2, 2, 2)
pointLight.castShadow = true
scene.add(pointLight)

gui.add(pointLight, 'intensity', 0, 2, 0.01)
gui.add(pointLight.position, 'x', -5, 5, 0.1)
gui.add(pointLight.position, 'y', -5, 5, 0.1)
gui.add(pointLight.position, 'z', -5, 5, 0.1)

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100)
camera.position.set(2, 2, 3)
scene.add(camera)

const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.shadowMap.enabled = true

const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

function tick() {
  const t = performance.now() / 1000
  sphere.position.x = Math.cos(t) * 1.5
  sphere.position.z = Math.sin(t) * 1.5
  controls.update()
  renderer.render(scene, camera)
  requestAnimationFrame(tick)
}
tick()
