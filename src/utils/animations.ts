import React from 'react';

/**
 * Attach mouse move tilt and glow handlers for desktop fine-pointer screens.
 */
export function handleCardMouseMove(e: React.MouseEvent<HTMLDivElement>) {
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (isTouch) return;

  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((y - centerY) / centerY) * -5; // max 5 deg tilt
  const rotateY = ((x - centerX) / centerX) * 5;

  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  card.style.borderColor = '#E8A317';
  card.style.boxShadow = '0 10px 30px -10px rgba(232, 163, 23, 0.2)';
}

export function handleCardMouseLeave(e: React.MouseEvent<HTMLDivElement>) {
  const card = e.currentTarget;
  card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  card.style.borderColor = '#222';
  card.style.boxShadow = 'none';
}

/**
 * Magnetic button hover handlers for desktop fine-pointer screens.
 */
export function handleMagneticMouseMove(e: React.MouseEvent<HTMLElement>) {
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (isTouch) return;

  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;

  btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
}

export function handleMagneticMouseLeave(e: React.MouseEvent<HTMLElement>) {
  const btn = e.currentTarget;
  btn.style.transform = 'translate(0px, 0px)';
  btn.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
}

export function handleMagneticMouseEnter(e: React.MouseEvent<HTMLElement>) {
  const btn = e.currentTarget;
  btn.style.transition = 'none';
}
