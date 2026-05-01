import * as THREE from 'three';

export class HeroScene {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private particles: THREE.Points;
  private particlePositions: Float32Array;
  private particleVelocities: Float32Array;
  private mouse: THREE.Vector2 = new THREE.Vector2();
  private animationId: number = 0;
  private canvas: HTMLCanvasElement;
  private linesMesh: THREE.LineSegments | null = null;
  private boundOnMouseMove: (e: MouseEvent) => void;
  private boundOnResize: () => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();

    const width = canvas.offsetWidth || window.innerWidth;
    const height = canvas.offsetHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    this.camera.position.z = 30;

    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);

    const particleCount = 800;
    const geometry = new THREE.BufferGeometry();
    this.particlePositions = new Float32Array(particleCount * 3);
    this.particleVelocities = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      this.particlePositions[i * 3] = (Math.random() - 0.5) * 80;
      this.particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      this.particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 30;

      this.particleVelocities[i * 3] = (Math.random() - 0.5) * 0.02;
      this.particleVelocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      this.particleVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.01;

      if (Math.random() > 0.7) {
        colors[i * 3] = 0.9;
        colors[i * 3 + 1] = 0.22;
        colors[i * 3 + 2] = 0.27;
      } else {
        colors[i * 3] = 1;
        colors[i * 3 + 1] = 1;
        colors[i * 3 + 2] = 1;
      }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(this.particlePositions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);

    this.createLines();

    this.boundOnMouseMove = this.onMouseMove.bind(this);
    this.boundOnResize = this.onResize.bind(this);
    window.addEventListener('mousemove', this.boundOnMouseMove);
    window.addEventListener('resize', this.boundOnResize);
  }

  private createLines(): void {
    const maxConnections = 150;
    const connectionDistance = 12;
    const positions = this.particlePositions;
    const count = positions.length / 3;

    const linePositions: number[] = [];

    let connections = 0;
    for (let i = 0; i < count && connections < maxConnections; i++) {
      for (let j = i + 1; j < count && connections < maxConnections; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < connectionDistance) {
          linePositions.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          );
          connections++;
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

    const lineMat = new THREE.LineBasicMaterial({
      color: 0xe63946,
      transparent: true,
      opacity: 0.15,
    });

    if (this.linesMesh) {
      this.scene.remove(this.linesMesh);
    }

    this.linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    this.scene.add(this.linesMesh);
  }

  private onMouseMove(event: MouseEvent): void {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  }

  private onResize(): void {
    const width = this.canvas.offsetWidth;
    const height = this.canvas.offsetHeight;
    if (width === 0 || height === 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  animate(): void {
    this.animationId = requestAnimationFrame(this.animate.bind(this));

    const time = Date.now() * 0.001;
    this.particles.rotation.y = time * 0.04;
    this.particles.rotation.x = time * 0.015;

    if (this.linesMesh) {
      this.linesMesh.rotation.y = time * 0.04;
      this.linesMesh.rotation.x = time * 0.015;
    }

    this.camera.position.x += (this.mouse.x * 3 - this.camera.position.x) * 0.02;
    this.camera.position.y += (this.mouse.y * 2 - this.camera.position.y) * 0.02;

    this.renderer.render(this.scene, this.camera);
  }

  dispose(): void {
    cancelAnimationFrame(this.animationId);
    this.renderer.dispose();
    window.removeEventListener('mousemove', this.boundOnMouseMove);
    window.removeEventListener('resize', this.boundOnResize);
  }
}
