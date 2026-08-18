import React from "react";


export default function About({
  title=" Condition & Attending ",
  descriptionp1="  At enim hic etiam dolore. Dulce amarum, leve asperum, prope longe,stare movere, quadratum rotundum. At certe gravius. Nullus estigitur cuiusquam dies natalis. Paulum, cum regem Persen captum adduceret, eodem flumine invectio?",
  descriptionp2="  Quare hoc videndum est, possitne nobis hoc ratio philosopho dare. Sed finge non solum callidum eum, qui aliquid improbe faciat, verum etiam praepotentem, ut M. Est autem officium, quod ita factum est, ut eius facti probabilis ratio reddi possit.  ",
  
  title2=" Terms & Use",
  description2p1="Ut proverbia non nulla veriora sint quam vestra dogmata. Tame aberra mus a proposito, et, ne longius, prosrus, inquam, Piso, siista mala sunt, placet. Omnes enim iucundum motum, quo sensus hilaretur. Cum id fugiunt, re eadem defendunt, quae Peripatetici,verba. Quibusnam praeteritis? Portenta haec esse dicit, quidam hacentus; Si id dicis, vicimus. Quia ita affectus, beatum esse numquam probabis; Igitur neque stultorum quisquam beatus neque sapientium non beatus.",
 description2p2=" Dicam, inquam, et quidem discendi causa magis, quam quo te aut Epicurum reprehensum velim. Dolor ergo, id est summum malum,metuetur semper, etiamsi non aderit."
}) {
   
  return (
    
    
 
        <div>
        {/* Content */}
        <div className="p-5 overflow-y-auto h-[calc(100vh-110px)]">
          <section className="mb-6">
            <h3 className="text-gray-900 font-semibold text-base md:text-lg mb-2 lg:text-xl">
              {title}
            </h3>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed lg:text-md">
              {descriptionp1}

              <br />
              <br />
              {descriptionp2}
            </p>
          </section>

          <section>
            <h3 className="text-gray-900 font-semibold text-base md:text-lg mb-2 lg:text-xl">
             {title2}
            </h3>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed flex flex-auto lg:text-md">
              
              {description2p1}
              <br />
              <br />
              {description2p2}
            </p>
          </section>
        </div>
      </div>
  )}