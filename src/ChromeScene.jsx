import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ChromeScene(){
  const mount=useRef(null)
  useEffect(()=>{
    const host=mount.current
    if(!host)return
    let renderer,frame,observer
    try{
      const scene=new THREE.Scene()
      const camera=new THREE.PerspectiveCamera(36,host.clientWidth/host.clientHeight,.1,100)
      camera.position.z=5.8
      renderer=new THREE.WebGLRenderer({alpha:true,antialias:true})
      renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.7))
      renderer.setSize(host.clientWidth,host.clientHeight)
      renderer.outputColorSpace=THREE.SRGBColorSpace
      host.appendChild(renderer.domElement)
      const geometry=new THREE.IcosahedronGeometry(1.35,5)
      const material=new THREE.MeshStandardMaterial({color:0xbfc3c8,metalness:1,roughness:.16})
      const sphere=new THREE.Mesh(geometry,material)
      scene.add(sphere)
      const ambient=new THREE.AmbientLight(0xffffff,.65);scene.add(ambient)
      const key=new THREE.PointLight(0xffffff,85);key.position.set(3,3,4);scene.add(key)
      const rim=new THREE.PointLight(0x8ea4c0,45);rim.position.set(-4,-1,2);scene.add(rim)
      const fill=new THREE.PointLight(0xffffff,25);fill.position.set(0,-3,-2);scene.add(fill)
      const ring=new THREE.Mesh(new THREE.TorusGeometry(1.75,.006,8,180),new THREE.MeshBasicMaterial({color:0x85898e,transparent:true,opacity:.42}))
      ring.rotation.x=1.15;ring.rotation.y=.25;scene.add(ring)
      const pointer={x:0,y:0}
      const onMove=e=>{const r=host.getBoundingClientRect();pointer.x=((e.clientX-r.left)/r.width-.5)*2;pointer.y=((e.clientY-r.top)/r.height-.5)*2}
      host.addEventListener('pointermove',onMove)
      const resize=()=>{if(!host.clientWidth||!host.clientHeight)return;camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)}
      observer=new ResizeObserver(resize);observer.observe(host)
      const clock=new THREE.Clock()
      const animate=()=>{frame=requestAnimationFrame(animate);const t=clock.getElapsedTime();sphere.rotation.y=t*.16+pointer.x*.13;sphere.rotation.x=Math.sin(t*.22)*.12+pointer.y*.1;ring.rotation.z=t*.07;renderer.render(scene,camera)}
      animate()
      return()=>{cancelAnimationFrame(frame);observer?.disconnect();host.removeEventListener('pointermove',onMove);geometry.dispose();material.dispose();renderer.dispose();if(renderer.domElement.parentNode===host)host.removeChild(renderer.domElement)}
    }catch(e){host.classList.add('scene-fallback')}
    return()=>{cancelAnimationFrame(frame);observer?.disconnect();renderer?.dispose()}
  },[])
  return <div className="chrome-scene" ref={mount}><div className="scene-fallback-orb"/></div>
}