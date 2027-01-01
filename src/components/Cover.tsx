import fs from "node:fs";
import path from "node:path";
import refs from "@/lib/ref.json";
type Box = [number, number, number, number?, number?];
const at = ([x, y, w, h, r]: Box) => ({ left: `${x / 15.36}%`, top: `${y / 10.5}%`, width: `${w / 15.36}%`, height: h ? `${h / 10.62}%` : undefined, rotate: r ? `${r}deg` : undefined });
function Art({ id, box, c = "" }: { id: keyof typeof refs; box: Box; c?: string }) {
  const file = refs[id][0];
  const here = fs.existsSync(path.join(process.cwd(), "public/assets/ref", file));
  return <div className={`at art a-${id} ${c}`} style={at(box)}>{here ? <img src={`/assets/ref/${file}`} alt="" /> : <span>{file}</span>}</div>;
}
const T = ({ box, c, children }: { box: Box; c: string; children: React.ReactNode }) => <div className={`at ${c}`} style={at(box)}>{children}</div>;
export default function Cover() {
  return (<div className="board"><div className="sheet">
    <Art id="hero" box={[0, 0, 1536, 638]} />
    <Art id="collage" box={[1195, 25, 341, 545]} c="deco" />
    <Art id="paper" box={[0, 558, 1536, 504]} c="deco" />
    {[["tab1", 0, 10, "#key"], ["tab2", 0, 126, "#key"], ["tab3", 0, 242, "#about"], ["tab4", 0, 362, "#photography"], ["tab5", 0, 478, "#about"]].map(([id, x, y, href]) =>
      <a key={id} href={String(href)} className="deco" aria-label={`Jump to ${String(href).slice(1)}`}><Art id={id as keyof typeof refs} box={[Number(x), Number(y), 120, 168]} /></a>)}
    <Art id="logo" box={[132, 17, 46, 46]} />
    <T box={[190, 15, 300]} c="brand">HANSHAL BOBATE<small>RESEARCH · ENGINEERING · EXPLORATION</small></T>
    <nav aria-label="Main">{[["Home", 563, "#top"], ["About", 657, "#about"], ["Projects", 752, "#key"], ["Field Notes", 858, "#record"], ["Photography", 989, "#photography"], ["Contact", 1129, "#contact"]].map(([n, x, h]) =>
      <a key={n} href={String(h)} className="at link" style={at([Number(x), 27, 110])}>{n}</a>)}</nav>
    <Art id="compass" box={[1388, 18, 32, 32]} c="deco" />
    <T box={[1431, 16, 100]} c="coords">21.1458° N<br />79.0882° E</T>
    <T box={[177, 124, 300]} c="kicker">FIELD JOURNAL / VOL. 01</T>
    <h1 className="at" style={at([175, 151, 640])}>Between the wild<br />and the engineered.</h1>
    <Art id="stroke" box={[395, 280, 315, 15]} />
    <T box={[176, 308, 520]} c="lede">A computer science student exploring intelligent systems,<br />field technology and the natural world.</T>
    <a className="at btn" href="#key" style={at([176, 381, 220, 48])}>Explore My Work →</a>
    <a className="at under" href="#about" style={at([435, 392, 80])}>About Me</a>
    <T box={[181, 494, 520]} c="tags">{["CSE (AI/ML)", "COMPUTER VISION", "ROBOTICS", "WILDLIFE TECH"].map(t => <span key={t}>{t}</span>)}</T>
    <T box={[1108, 66, 275, 430, 5]} c="frame deco"><i /></T>
    <Art id="note" box={[1322, 188, 178, 346]} c="deco" />
    <Art id="tiger" box={[1063, 88, 335, 422, -4.5]} c="photo" />
    <Art id="clip" box={[1312, 70, 45, 95]} c="deco" />
    <T box={[132, 650, 250]} c="kicker dark">01 / THE EXPLORER</T>
    <h2 className="at" style={at([131, 674, 300])}>About Me</h2>
    <T box={[132, 754, 300]} c="bio">I’m Hanshal, a CSE (AI/ML) student at<br />Ramdeobaba University, Nagpur.<br />I build software, train models, tinker with<br />hardware, and spend a lot of time in forests<br />with a camera (and binoculars) in hand.</T>
    <a className="at btn line" href="#about" style={at([229, 909, 176, 45])}>Read My Story →</a>
    <Art id="bird" box={[45, 880, 195, 165]} c="deco" />
    <Art id="explorer" box={[445, 662, 320, 350, 2.5]} c="photo" />
    <Art id="tape" box={[527, 634, 124, 42]} c="deco" />
    <T box={[818, 634, 260]} c="kicker dark">02 / SELECTED WORK</T>
    <h2 className="at" style={at([817, 656, 300])}>Projects</h2>
    <a className="at under dark" href="#key" style={at([1327, 656, 150])}>View All Projects →</a>
    <Art id="card" box={[821, 733, 675, 287]} />
    <T box={[859, 762, 400]} c="card"><b>FEATURED</b><h3>Vision-Based<br />Autonomous Navigation</h3><p>Perception and navigation system for<br />an Unmanned Ground Vehicle in<br />outdoor environments.</p>
      <ul>{["Computer Vision", "YOLOv8", "Depth Estimation", "Navigation", "Robotics"].map(t => <li key={t}>{t}</li>)}</ul></T>
    <Art id="rover" box={[1163, 750, 315, 255]} />
    <Art id="sprig" box={[1002, 436, 190, 172]} c="deco" />
  </div></div>);
}
