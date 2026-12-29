import { Morse } from '../../components/Morse'

const CODE = `[...CODE[c]].forEach((s, j) => {
  if (j) key.push(0);
  key.push(...(s === "." ? [1] : [1, 1, 1]));
});`

// Kaydırılabilir kod kutusu klavyeyle de kaydırılabilsin diye odaklanabilir.
function Code() {
  return (
    <pre tabIndex={0}>
      <code>{CODE}</code>
    </pre>
  )
}

export function Tr() {
  return (
    <>
      <p>
        GitHub profilimin en üstünde küçük bir telsiz ekranı duruyor. Ekranda adım, altında bir spektrum, onun altında da aşağı
        doğru akan bir şelale var. Şelaledeki en güçlü sinyal rastgele değil: Mors koduyla FURKAN yazıyor.
      </p>
      <p>
        Bütün ekran tek bir SVG dosyası. Tarayıcıda çalışan bir betik yok, çünkü GitHub README içinde betiğe izin vermiyor.
        Animasyonun tamamını önceden hesaplayıp dosyaya yazmam gerekti.
      </p>
      <h2>Önce sinyal</h2>
      <p>
        Mors kodu aslında bir zaman çizelgesi. Nokta bir birim, çizgi üç birim sürer. Aynı harfin işaretleri arasında bir, harfler
        arasında üç birim susulur. Kodda bu, birler ve sıfırlardan oluşan bir dizi: bir ise verici açık, sıfır ise kapalı.
      </p>
      <figure>
        <Morse />
        <figcaption>Kısa bloklar nokta, uzun bloklar çizgi.</figcaption>
      </figure>
      <Code />
      <p>
        Adım 57 birim tutuyor. Tekrar başlamadan önce yedi birim daha sessizlik ekledim, böylece döngü 64 adıma tamamlandı. Her
        adım 0,16 saniye sürdüğü için ad yaklaşık on saniyede bir yeniden geçiyor.
      </p>
      <h2>Sonra gürültü</h2>
      <p>
        Gerçek bir şelalede yalnızca sinyal olmaz. Her sütuna biraz gürültü, bir kenara yavaşça kayan bir yayın, ortaya da hiç
        susmayan ince bir taşıyıcı koydum. Böylece göz, düzenli olanı kendisi buluyor.
      </p>
      <p>
        Ekran tek renk olduğu için “biraz parlak” diye bir nokta yok; nokta ya yanıyor ya sönük. Ara tonları 4×4’lük bir Bayer
        deseniyle verdim. Sinyal güçlendikçe o bölgede daha çok nokta yanıyor ve uzaktan bakınca gri gibi görünüyor.
      </p>
      <h2>En son hareket</h2>
      <p>
        Spektrumun 64 karesi bir film şeridi gibi alt alta duruyor. Animasyon şeridi kare kare yukarı kaydırıyor, arada yumuşatma
        yok. Şelale ise tek parça: her adımda bir nokta aşağı iniyor. Sistemde hareketi azaltma açıksa ikisi de duruyor.
      </p>
    </>
  )
}

export function En() {
  return (
    <>
      <p>
        At the top of my GitHub profile sits a small radio screen. It shows my name, a spectrum under it, and a waterfall running
        down below that. The strongest signal in the waterfall is not random: it spells FURKAN in Morse code.
      </p>
      <p>
        The whole screen is a single SVG file. No script runs in the browser, because GitHub does not allow scripts in a README. I
        had to work out the entire animation in advance and write it into the file.
      </p>
      <h2>First, the signal</h2>
      <p>
        Morse code is really a timeline. A dot lasts one unit and a dash lasts three. There is one unit of silence between the
        marks of a letter, and three between letters. In code that is an array of ones and zeros: one means the transmitter is on,
        zero means it is off.
      </p>
      <figure>
        <Morse />
        <figcaption>Short blocks are dots, long blocks are dashes.</figcaption>
      </figure>
      <Code />
      <p>
        My name takes 57 units. I added seven more units of silence before it repeats, which rounds the loop up to 64 steps. Each
        step lasts 0.16 seconds, so the name comes around about every ten seconds.
      </p>
      <h2>Then, the noise</h2>
      <p>
        A real waterfall never holds just one signal. I gave every column a little noise, put a slowly drifting station to one
        side, and a thin carrier that never stops in the middle. The eye finds the regular one by itself.
      </p>
      <p>
        The screen has one colour, so a dot cannot be “slightly bright”; it is either lit or dark. The in-between tones come from a
        4×4 Bayer pattern. The stronger the signal, the more dots light up around it, and from a distance that reads as grey.
      </p>
      <h2>Last, the motion</h2>
      <p>
        The 64 frames of the spectrum are stacked like a film strip. The animation moves the strip up one frame at a time, with no
        easing between them. The waterfall is one piece that drops a dot per step. Both stop when the system asks for reduced
        motion.
      </p>
    </>
  )
}
