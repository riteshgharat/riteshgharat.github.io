---
title: Clinico
description: Clinic management platform with phone-OTP auth, role-based dashboards, WhatsApp booking and an AI voice receptionist. First prize at TechBlitz 2026.
date: 2026-04-01
year: 2026
tags: [full-stack, react, bun, postgresql, whatsapp, voice-ai]
status: hackathon · 1st prize
repo: https://github.com/riteshgharat/clinico
---

A clinic operations platform built for the TechBlitz 2026 hackathon, where it took
first prize. Patients, doctors and receptionists each get their own dashboard — and
bookings arrive from the web, from WhatsApp, or from a phone call answered by an AI
receptionist.

## The problem

Small clinics run on phone calls and a paper diary. Every booking channel is a
separate person, and every reschedule is a chance for two patients to land in the
same slot.

## What I built

- **Phone-first auth.** Six-digit OTP over WhatsApp, JWT sessions, role-based
  access control — no passwords to forget.
- **One scheduling engine.** Conflict detection, reschedule and cancel, shared by
  every channel so a voice booking obeys exactly the same rules as the web form.
- **WhatsApp bot.** Browse doctors, check slots, book — all inside a chat thread,
  with appointment notifications pushed back over WhatsApp.
- **Voice receptionist.** A Sarvam AI speech-to-speech pipeline: speech → intent
  and slot reasoning against live schedules → speech response, keeping it a
  conversation rather than a form.

## Stack

`React` · `TypeScript` · `Bun` · `Prisma` · `PostgreSQL` · Sarvam AI · WhatsApp
Cloud API

## What I learned

The channel is the product. Patients who would never install an app will happily
book by talking, and reusing the scheduling engine made that channel cheap to add.

Built with Team PKG at the 12-hour TechBlitz 2026 hackathon.
