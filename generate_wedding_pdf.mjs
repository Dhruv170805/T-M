/**
 * Generate the single-page continuous Royal Wedding Scroll PDF
 * Usage:
 *   npm run pdf
 *   (or: node generate_wedding_pdf.mjs)
 *
 * Output:
 *   Tejas_Mouli_Single_Scroll_Invitation.pdf
 */
import { chromium } from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const ICONS_DIR = path.join(PUBLIC_DIR, 'icons');
const OUTPUT_PDF = path.resolve(process.cwd(), 'Tejas & Mouli Wedding Invitation.pdf');

const MAP_DAY1 = 'https://maps.app.goo.gl/tEiiVKHUGUMnJ3oB7';
const MAP_DAY2 = 'https://maps.app.goo.gl/upXpwjCNZtTwhwiV9';
const MAP_RESIDENCE = 'https://maps.app.goo.gl/Y262JwQ8y6KVUP7g8';

const CHROME_PATHS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
];

function findChromeExecutable() {
  for (const p of CHROME_PATHS) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Google Chrome. Please install Chrome or update CHROME_PATHS.');
}

function toDataUri(filePath) {
  if (!fs.existsSync(filePath)) return '';
  const ext = path.extname(filePath).toLowerCase().replace('.', '');
  const mime = ext === 'svg' ? 'image/svg+xml' : `image/${ext === 'jpg' ? 'jpeg' : ext}`;
  const b64 = fs.readFileSync(filePath).toString('base64');
  return `data:${mime};base64,${b64}`;
}

function buildHtml(widthPx = 920, heightPx = 4430, s = 2) {
  const corner = toDataUri(path.join(PUBLIC_DIR, 'floral-corner.webp'));
  const mandala = toDataUri(path.join(PUBLIC_DIR, 'indian-mandala-art.webp'));
  const peacockLeft =
    toDataUri(path.join(PUBLIC_DIR, 'peacock-motif-left.webp')) ||
    toDataUri(path.join(PUBLIC_DIR, 'peacock-motif.webp'));
  const peacockRight = toDataUri(path.join(PUBLIC_DIR, 'peacock-motif.webp'));
  const ganpati = toDataUri(path.join(PUBLIC_DIR, 'ganpati-lineart.webp'));
  const mono = toDataUri(path.join(PUBLIC_DIR, 'tm-monogram.png'));
  const monoGold = toDataUri(path.join(PUBLIC_DIR, 'tm-monogram-gold.png'));
  const couple = toDataUri(path.join(PUBLIC_DIR, 'couple-illustration.webp'));
  const sunflower = toDataUri(path.join(PUBLIC_DIR, 'sunflower.webp'));
  const icon = (name) => toDataUri(path.join(ICONS_DIR, `${name}.webp`));

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  @page { size: ${widthPx}px ${heightPx}px; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: ${widthPx}px;
    background-color: #f7efe0;
    font-family: Georgia, serif;
    color: #3a2d28;
    line-height: 1.44;
    padding: ${14 * s}px;
  }
  .rod {
    height: ${16 * s}px;
    border-radius: 999px;
    background: linear-gradient(180deg, #faebb2 0%, #d7ab4a 35%, #9c6d1b 75%, #523508 100%);
    border: ${1 * s}px solid rgba(200, 155, 60, 0.85);
    box-shadow: 0 ${6 * s}px ${14 * s}px rgba(58, 35, 10, 0.24);
  }
  .scroll-body {
    width: 94%;
    margin: 0 auto;
    background: #fcf7ec;
    border-left: ${1.5 * s}px solid rgba(200, 155, 60, 0.65);
    border-right: ${1.5 * s}px solid rgba(200, 155, 60, 0.65);
    padding: ${14 * s}px ${12 * s}px;
  }
  .card {
    position: relative;
    overflow: hidden;
    background: #fffdf8;
    border: ${1.5 * s}px solid rgba(200, 155, 60, 0.72);
    border-radius: ${20 * s}px;
    padding: ${18 * s}px ${15 * s}px;
    margin-bottom: ${14 * s}px;
    box-shadow: 0 ${8 * s}px ${22 * s}px rgba(82, 15, 15, 0.08);
  }
  .card:last-child { margin-bottom: 0; }
  .corner-tl { position: absolute; top: ${2 * s}px; left: ${2 * s}px; width: ${56 * s}px; opacity: 0.76; }
  .corner-tr { position: absolute; top: ${2 * s}px; right: ${2 * s}px; width: ${56 * s}px; opacity: 0.76; transform: scaleX(-1); }
  .corner-bl { position: absolute; bottom: ${2 * s}px; left: ${2 * s}px; width: ${52 * s}px; opacity: 0.72; transform: scaleY(-1); }
  .corner-br { position: absolute; bottom: ${2 * s}px; right: ${2 * s}px; width: ${52 * s}px; opacity: 0.72; transform: scale(-1, -1); }
  .hero-card { text-align: center; padding: ${44 * s}px ${16 * s}px ${18 * s}px; border-radius: ${22 * s}px; }
  .kicker {
    position: relative; z-index: 2;
    font-family: sans-serif; font-size: ${8.5 * s}pt; font-weight: 700;
    letter-spacing: ${2.2 * s}px; text-transform: uppercase; color: #d94e32;
  }
  .sub-kicker {
    position: relative; z-index: 2;
    font-family: sans-serif; font-size: ${7.5 * s}pt; font-weight: 600;
    letter-spacing: ${1.8 * s}px; text-transform: uppercase; color: #7a1919; margin-top: ${3 * s}px;
  }
  .shloka {
    position: relative; z-index: 2; font-style: italic; font-size: ${11 * s}pt;
    color: #7a1919; margin-top: ${10 * s}px; padding: 0 ${26 * s}px;
  }
  .center-stage { position: relative; display: table; width: 100%; margin: ${18 * s}px auto ${10 * s}px; }
  .mandala-bg-ganpati {
    position: absolute; top: 50%; left: 50%;
    width: ${210 * s}px; height: ${210 * s}px;
    margin-top: ${-105 * s}px; margin-left: ${-105 * s}px;
    opacity: 0.24; z-index: 1;
  }
  .stage-cell { position: relative; z-index: 2; display: table-cell; vertical-align: middle; text-align: center; }
  .peacock-l { width: ${92 * s}px; height: auto; }
  .peacock-r { width: ${92 * s}px; height: auto; }
  .ganpati-img { height: ${122 * s}px; width: auto; }
  .mono-img { position: relative; z-index: 2; height: ${76 * s}px; width: auto; display: block; margin: ${6 * s}px auto ${4 * s}px; }
  .couple-title { position: relative; z-index: 2; font-size: ${23 * s}pt; font-weight: 700; color: #7a1919; margin-top: ${2 * s}px; }
  .amp { font-style: italic; color: #d94e32; font-weight: 400; }
  .couple-img { position: relative; z-index: 2; height: ${152 * s}px; width: auto; display: block; margin: ${8 * s}px auto; }
  .parentage-table { position: relative; z-index: 2; width: 100%; border-collapse: collapse; margin-top: ${8 * s}px; }
  .parentage-table td { width: 46%; vertical-align: top; text-align: center; padding: ${2 * s}px ${4 * s}px; }
  .parentage-table td.mid { width: 8%; vertical-align: middle; }
  .amp-badge {
    display: inline-block; width: ${26 * s}px; height: ${26 * s}px; line-height: ${26 * s}px;
    border-radius: 999px; border: ${1 * s}px solid #c89b3c; background: #fdfaf3;
    color: #d94e32; font-style: italic; font-size: ${13 * s}pt;
  }
  .date-pill {
    position: relative; z-index: 2; display: inline-block; margin-top: ${12 * s}px;
    padding: ${6 * s}px ${16 * s}px; border-radius: 999px; background: #fdfaf3;
    border: ${1 * s}px solid #c89b3c; color: #7a1919;
    font-family: sans-serif; font-size: ${8.5 * s}pt; font-weight: 700; text-decoration: none;
  }
  .day-head { position: relative; z-index: 2; text-align: center; margin-bottom: ${10 * s}px; }
  .day-pill {
    display: inline-block; padding: ${3 * s}px ${12 * s}px; border-radius: 999px;
    background: #fef3c7; border: ${1 * s}px solid #f4b41a;
    font-family: sans-serif; font-size: ${7.5 * s}pt; font-weight: 700;
    letter-spacing: ${1.5 * s}px; text-transform: uppercase; color: #7a1919;
  }
  .day-title { font-size: ${17 * s}pt; font-weight: 700; color: #7a1919; margin-top: ${4 * s}px; }
  .sunflower-sm { width: ${20 * s}px; height: ${20 * s}px; display: inline-block; vertical-align: middle; }
  .ritual-table { position: relative; z-index: 2; width: 100%; border-collapse: separate; border-spacing: 0 ${6 * s}px; }
  .ritual-row td {
    background: #fdfaf3;
    border-top: ${1 * s}px solid rgba(200,155,60,0.45);
    border-bottom: ${1 * s}px solid rgba(200,155,60,0.45);
    padding: ${7 * s}px ${10 * s}px; vertical-align: middle;
  }
  .ritual-row td:first-child {
    width: ${44 * s}px; border-left: ${1 * s}px solid rgba(200,155,60,0.45);
    border-radius: ${12 * s}px 0 0 ${12 * s}px; text-align: center;
  }
  .ritual-row td:last-child {
    width: ${78 * s}px; border-right: ${1 * s}px solid rgba(200,155,60,0.45);
    border-radius: 0 ${12 * s}px ${12 * s}px 0; text-align: right;
  }
  .ritual-icon { width: ${28 * s}px; height: ${28 * s}px; display: inline-block; vertical-align: middle; }
  .ritual-name { font-size: ${11.5 * s}pt; font-weight: 700; color: #7a1919; }
  .time-badge {
    display: inline-block; padding: ${3 * s}px ${8 * s}px; border-radius: 999px;
    background: #fef3c7; font-family: sans-serif; font-size: ${7.5 * s}pt; font-weight: 700; color: #7a1919;
  }
  .venue-note { position: relative; z-index: 2; text-align: center; font-size: ${8.5 * s}pt; color: #3a2d28; margin-top: ${8 * s}px; }
  .venue-note a { color: #7a1919; font-weight: 700; text-decoration: underline; }
  .sub-box {
    position: relative; z-index: 2; background: #fdfaf3;
    border: ${1 * s}px solid rgba(200,155,60,0.5); border-radius: ${14 * s}px;
    padding: ${12 * s}px ${13 * s}px; margin-bottom: ${10 * s}px;
  }
  .sub-box:last-child { margin-bottom: 0; }
  .host-row { display: table; width: 100%; margin-top: ${5 * s}px; }
  .host-name { display: table-cell; vertical-align: middle; font-family: sans-serif; font-size: ${8.6 * s}pt; font-weight: 600; }
  .host-phone { display: table-cell; vertical-align: middle; text-align: right; }
  .phone-pill {
    display: inline-block; padding: ${2.5 * s}px ${9 * s}px; border-radius: 999px;
    border: ${1 * s}px solid #c89b3c; background: #fffdf8; color: #7a1919;
    font-family: sans-serif; font-size: ${7.8 * s}pt; font-weight: 700; text-decoration: none;
  }
  .addr-strip {
    margin-top: ${7 * s}px; padding: ${6 * s}px ${10 * s}px; border-radius: ${10 * s}px;
    background: #fef8ea; border: ${1 * s}px solid rgba(200,155,60,0.4);
    font-family: sans-serif; font-size: ${8 * s}pt; color: #3a2d28; text-decoration: none; display: block;
  }
  .venue-grid-table { position: relative; z-index: 2; width: 100%; border-collapse: separate; border-spacing: ${8 * s}px 0; }
  .venue-cell-card {
    width: 50%; height: ${122 * s}px; background: #fdfaf3;
    border: ${1 * s}px solid rgba(200,155,60,0.5); border-radius: ${12 * s}px;
    padding: ${10 * s}px; text-align: center; vertical-align: bottom;
  }
  .venue-top-copy { min-height: ${74 * s}px; vertical-align: top; }
  .map-btn {
    display: inline-block; margin-top: ${6 * s}px; padding: ${6 * s}px ${12 * s}px;
    border-radius: 999px; background: #7a1919; color: #fdfaf3;
    font-family: sans-serif; font-size: ${7.6 * s}pt; font-weight: 600; text-decoration: none;
  }
  .footer-card {
    position: relative; overflow: hidden; background-color: #681212; color: #fdfaf3;
    border: ${2 * s}px solid #c89b3c; border-radius: ${20 * s}px;
    padding: ${18 * s}px ${16 * s}px; text-align: center;
  }
  .footer-mandala-wrap {
    position: relative; width: ${136 * s}px; height: ${136 * s}px;
    margin: 0 auto ${8 * s}px; overflow: hidden; border-radius: 999px;
  }
  .mandala-bg-tm { position: absolute; top: 0; left: 0; width: ${136 * s}px; height: ${136 * s}px; opacity: 0.24; z-index: 1; }
  .mono-gold-box { position: relative; z-index: 2; width: ${136 * s}px; height: ${136 * s}px; display: table-cell; vertical-align: middle; text-align: center; }
  .mono-gold { height: ${78 * s}px; width: auto; display: inline-block; vertical-align: middle; }
</style>
</head>
<body>
  <div class="rod"></div>
  <div class="scroll-body">

    <div class="card hero-card">
      <img class="corner-tl" src="${corner}" />
      <img class="corner-tr" src="${corner}" />
      <img class="corner-bl" src="${corner}" />
      <img class="corner-br" src="${corner}" />
      <div class="kicker">|| Shri Ganeshaya Namah ||</div>
      <div class="sub-kicker">Jay Shri Vihod Maa &bull; Jay Shri Krishna</div>
      <p class="shloka">&ldquo;Vakratunda Mahakaya Suryakoti Samaprabha,<br>Nirvighnam Kuru Me Deva Sarvakaryeshu Sarvada.&rdquo;</p>
      <div class="center-stage">
        <img class="mandala-bg-ganpati" src="${mandala}" />
        <div class="stage-cell"><img class="peacock-l" src="${peacockLeft}" /></div>
        <div class="stage-cell"><img class="ganpati-img" src="${ganpati}" /></div>
        <div class="stage-cell"><img class="peacock-r" src="${peacockRight}" /></div>
      </div>
      <img class="mono-img" src="${mono}" />
      <div class="couple-title">Tejas <span class="amp">&amp;</span> Mouli</div>
      <div class="sub-kicker" style="color:#c89b3c;">Wedding Invitation &bull; 2nd Feb 2027</div>
    </div>

    <div class="card" style="text-align:center;">
      <img class="corner-tl" src="${corner}" />
      <img class="corner-tr" src="${corner}" />
      <img class="corner-bl" src="${corner}" />
      <img class="corner-br" src="${corner}" />
      <div class="kicker">Shubh Vivah Invitation</div>
      <p style="position:relative; z-index:2; font-size:${10.5 * s}pt; color:#3a2d28; margin-top:${4 * s}px;">
        With the boundless grace of Shri Vihod Mataji, we joyfully invite you to celebrate the auspicious union of
      </p>
      <img class="couple-img" src="${couple}" />
      <table class="parentage-table">
        <tr>
          <td>
            <div style="font-size:${14 * s}pt; font-weight:700; color:#7a1919;">Tejas</div>
            <div style="font-size:${9 * s}pt; margin-top:${2 * s}px;">Son of Smt. Jigishaben</div>
            <div style="font-style:italic; color:#7a1919; font-size:${9.5 * s}pt;">&amp;</div>
            <div style="font-size:${9 * s}pt;">Dr. Rajeshkumar Prabhudas Patel</div>
            <div style="font-size:${7.8 * s}pt; color:#6e5d56; margin-top:${2 * s}px;">Kanbhaipura (currently in Ode)</div>
          </td>
          <td class="mid"><span class="amp-badge">&amp;</span></td>
          <td>
            <div style="font-size:${14 * s}pt; font-weight:700; color:#7a1919;">Mouli</div>
            <div style="font-size:${9 * s}pt; margin-top:${2 * s}px;">Daughter of Smt. Heenaben</div>
            <div style="font-style:italic; color:#7a1919; font-size:${9.5 * s}pt;">&amp;</div>
            <div style="font-size:${9 * s}pt;">Shri Chiragbhai Vitthalbhai Patel</div>
            <div style="font-size:${7.8 * s}pt; color:#6e5d56; margin-top:${2 * s}px;">Sayama (currently in Anand)</div>
          </td>
        </tr>
      </table>
      <a class="date-pill" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Tejas+%26+Mouli+-+Shubh+Vivah&dates=20270202T093000Z/20270202T163000Z&location=Umang+Party+Plot,+near+Chikhodra+Chokdi,+Anand,+Gujarat">
        2nd Feb 2027, Tuesday &bull; Add to Calendar
      </a>
    </div>

    <div class="card">
      <img class="corner-tl" src="${corner}" />
      <img class="corner-tr" src="${corner}" />
      <img class="corner-bl" src="${corner}" />
      <img class="corner-br" src="${corner}" />
      <div class="day-head">
        <div class="day-pill">Day 1 &bull; Vidhi &bull; Monday, 1st Feb 2027</div>
        <div class="day-title">Manglik Prasango</div>
        <div style="font-size:${8 * s}pt; color:#6e5d56;">Samvat 2083, Paush Vad-10</div>
      </div>
      <table class="ritual-table">
        <tr class="ritual-row"><td><img class="ritual-icon" src="${icon('diya')}" /></td><td><span class="ritual-name">Ganesh Sthapana</span></td><td><span class="time-badge">3:00 PM</span></td></tr>
        <tr class="ritual-row"><td><img class="ritual-icon" src="${icon('mandap')}" /></td><td><span class="ritual-name">Mandap Muhurat</span></td><td><span class="time-badge">3:00 PM</span></td></tr>
        <tr class="ritual-row"><td><img class="ritual-icon" src="${icon('matli')}" /></td><td><span class="ritual-name">Matli Vadhavna</span></td><td><span class="time-badge">3:30 PM</span></td></tr>
        <tr class="ritual-row"><td><img class="ritual-icon" src="${icon('haldi')}" /></td><td><span class="ritual-name">Pithi / Haldi</span></td><td><span class="time-badge">4:00 PM</span></td></tr>
        <tr class="ritual-row"><td><img class="ritual-icon" src="${icon('havankund')}" /></td><td><span class="ritual-name">Grahashanti</span></td><td><span class="time-badge">4:30 PM</span></td></tr>
        <tr class="ritual-row"><td><img class="ritual-icon" src="${icon('thali')}" /></td><td><span class="ritual-name">Bhojan Samarambh</span></td><td><span class="time-badge">6:30 PM</span></td></tr>
      </table>
      <div class="venue-note">Venue: <a href="${MAP_DAY1}">Matrushree Sanskrutik Kendra</a>, Sarsa–Umreth Road, Ode</div>
    </div>

    <div class="card">
      <img class="corner-tl" src="${corner}" />
      <img class="corner-tr" src="${corner}" />
      <img class="corner-bl" src="${corner}" />
      <img class="corner-br" src="${corner}" />
      <div class="day-head">
        <div class="day-pill">Day 2 &bull; Tuesday, 2nd Feb 2027</div>
        <div class="day-title">Shubh Vivah</div>
        <div style="font-size:${8 * s}pt; color:#6e5d56;">Samvat 2083, Paush Vad-11</div>
      </div>
      <table class="ritual-table">
        <tr class="ritual-row">
          <td><img class="ritual-icon" src="${icon('shehnai')}" /></td>
          <td><div class="kicker" style="font-size:${6.8 * s}pt; color:#c89b3c;">Jaan Prasthan / Baraat</div><div class="ritual-name">From residence, Ode</div></td>
          <td><span class="time-badge">3:00 PM</span></td>
        </tr>
        <tr class="ritual-row">
          <td><img class="ritual-icon" src="${icon('hastmelap')}" /></td>
          <td><div class="kicker" style="font-size:${6.8 * s}pt; color:#c89b3c;">Hast Melap</div><div class="ritual-name">The Sacred Union</div></td>
          <td><span class="time-badge">6:00 PM</span></td>
        </tr>
      </table>
      <div class="venue-note">Venue: <a href="${MAP_DAY2}">Umang Party Plot</a>, near Chikhodra Chokdi, Anand</div>
    </div>

    <div class="card">
      <img class="corner-tl" src="${corner}" />
      <img class="corner-tr" src="${corner}" />
      <img class="corner-bl" src="${corner}" />
      <img class="corner-br" src="${corner}" />

      <div class="sub-box" style="text-align:center;">
        <div class="kicker">Aashirvachan</div>
        <div style="font-size:${11 * s}pt; font-weight:700; color:#7a1919; margin-top:${2 * s}px;">Late Jasuben &amp; Late Dr. Prabhudas Bakorbhai Patel</div>
        <div style="font-style:italic; font-size:${8.8 * s}pt; color:#3a2d28; margin-top:${2 * s}px;">Forever guiding and showering blessings upon this sacred union.</div>
      </div>

      <div class="sub-box" style="text-align:center;">
        <div class="kicker">Nimantrak</div>
        <div style="font-size:${11.5 * s}pt; font-weight:700; color:#7a1919; margin-top:${2 * s}px;">Family of Late Dr. Prabhudas Bakorbhai Patel</div>
        <div class="host-row"><div class="host-name">Dr. Rajeshkumar Prabhudas Patel</div><div class="host-phone"><a class="phone-pill" href="tel:+917270044445">72700 44445</a></div></div>
        <div class="host-row"><div class="host-name">Jigishaben Rajeshkumar Patel</div><div class="host-phone"><a class="phone-pill" href="tel:+917270044446">72700 44446</a></div></div>
        <div class="host-row"><div class="host-name">Dr. Mihirkumar Rajeshkumar Patel</div><div class="host-phone"><a class="phone-pill" href="tel:+917270044447">72700 44447</a></div></div>
        <div class="host-row"><div class="host-name">Kajalben Mihirkumar Patel</div><div class="host-phone"><a class="phone-pill" href="tel:+918866861123">88668 61123</a></div></div>
        <a class="addr-strip" href="${MAP_RESIDENCE}">3254, Budheshwar Society, Ode &bull; Open with Map</a>
      </div>

      <div class="sub-box" style="text-align:center;">
        <div class="kicker">Mosalu</div>
        <div style="font-size:${11 * s}pt; font-weight:700; color:#7a1919; margin-top:${2 * s}px;">Family of Late Fulabhai Mathurbhai Patel</div>
        <div style="font-size:${8.8 * s}pt; font-weight:600; color:#3a2d28; margin-top:${4 * s}px;">Shri Ishwarbhai Motibhai Patel</div>
        <div style="font-size:${8.8 * s}pt; font-weight:600; color:#3a2d28; margin-top:${2 * s}px;">Smt. Sonalben &amp; Shri Keturbhai Ishwarbhai Patel</div>
        <div style="font-size:${8.8 * s}pt; font-weight:600; color:#3a2d28; margin-top:${2 * s}px;">Charvi Keturbhai Patel &amp; Jeet Keturbhai Patel</div>
        <div style="font-size:${8 * s}pt; font-weight:400; color:#6e5d56; margin-top:${1 * s}px;">(Piplav, currently in Surat)</div>
      </div>

      <div class="sub-box" style="text-align:center; background:#fffaf0;">
        <div class="kicker"><img class="sunflower-sm" src="${sunflower}" /> Tahuko <img class="sunflower-sm" src="${sunflower}" /></div>
        <p style="font-style:italic; font-size:${9.8 * s}pt; color:#7a1919; margin-top:${4 * s}px;">
          &ldquo;Our beloved Uncle&rsquo;s wedding has arrived, bringing a treasure of joy! Come, all dear ones, grace this auspicious celebration and bless our dear Uncle &amp; Aunt.&rdquo;
        </p>
        <div class="kicker" style="color:#c89b3c; margin-top:${5 * s}px;">&mdash; Pranika, Shrivi &amp; Siya &mdash;</div>
      </div>

      <table class="venue-grid-table">
        <tr>
          <td class="venue-cell-card">
            <div class="venue-top-copy">
              <div class="kicker" style="font-size:${6.8 * s}pt; color:#c89b3c;">Day 1 &bull; Vidhi</div>
              <div style="font-size:${10.5 * s}pt; font-weight:700; color:#7a1919; margin-top:${2 * s}px;">Matrushree Sanskrutik Kendra</div>
              <div style="font-size:${8 * s}pt; color:#3a2d28; margin-top:${1 * s}px;">Sarsa–Umreth Road, Ode</div>
            </div>
            <a class="map-btn" href="${MAP_DAY1}">Open with Map</a>
          </td>
          <td class="venue-cell-card">
            <div class="venue-top-copy">
              <div class="kicker" style="font-size:${6.8 * s}pt; color:#c89b3c;">Day 2 &bull; Shubh Vivah</div>
              <div style="font-size:${10.5 * s}pt; font-weight:700; color:#7a1919; margin-top:${2 * s}px;">Umang Party Plot</div>
              <div style="font-size:${8 * s}pt; color:#3a2d28; margin-top:${1 * s}px;">Near Chikhodra Chokdi, Anand</div>
            </div>
            <a class="map-btn" href="${MAP_DAY2}">Open with Map</a>
          </td>
        </tr>
      </table>
    </div>

    <div class="footer-card">
      <div class="footer-mandala-wrap">
        <img class="mandala-bg-tm" src="${mandala}" />
        <div class="mono-gold-box"><img class="mono-gold" src="${monoGold}" /></div>
      </div>
      <p style="position:relative; z-index:2; font-style:italic; font-size:${11 * s}pt; color:#fde68a;">
        &ldquo;Chandlo and gifts are not accepted; please forgive us.&rdquo;
      </p>
      <p style="position:relative; z-index:2; font-size:${9 * s}pt; margin-top:${4 * s}px; color:#fdfaf3;">
        Your gracious presence and heartfelt blessings are our most precious gift.
      </p>
      <div style="position:relative; z-index:2; font-size:${10.5 * s}pt; letter-spacing:${3 * s}px; text-transform:uppercase; color:#fde68a; margin-top:${12 * s}px; font-weight:700;">
        Tejas &amp; Mouli &bull; 2027
      </div>
    </div>

  </div>
  <div class="rod"></div>
</body>
</html>`;
}

async function run() {
  const html = buildHtml(920, 6000, 2);
  const browser = await chromium.launch({
    executablePath: findChromeExecutable(),
    headless: true,
    args: ['--no-sandbox', '--disable-gpu'],
  });
  const page = await browser.newPage({ viewport: { width: 920, height: 1200 } });
  await page.setContent(html, { waitUntil: 'load' });
  const totalHeight = await page.evaluate(() => Math.ceil(document.body.scrollHeight));
  const finalHeight = totalHeight + 8;
  await page.addStyleTag({
    content: `@page { size: 920px ${finalHeight}px !important; margin: 0 !important; }`,
  });
  await page.pdf({
    path: OUTPUT_PDF,
    width: '920px',
    height: `${finalHeight}px`,
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
  });
  await browser.close();
  console.log(`Generated: ${OUTPUT_PDF} (920px x ${finalHeight}px)`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
