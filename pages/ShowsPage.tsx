import React, { useState } from 'react';
import Button from '../components/common/Button';
import ContactModal from '../components/common/ContactModal';

// Updated mock data for shows
const shows = [
  {
    title: "Børneshows",
    description: "Et hylende morsomt og interaktivt show for børn i alle aldre. Sine og hendes dukker tager publikum med på en rejse fyldt med magi, musik og masser af grin. Perfekt til fødselsdage, institutioner og byfester.",
    imageUrl: "https://picsum.photos/seed/borneshow/600/400",
    duration: "40 minutter",
    audience: "Børn & familier",
  },
  {
    title: "Walk Around",
    description: "Skab liv og en uformel stemning til dit næste arrangement. Sine bevæger sig rundt blandt gæsterne med en fræk dukke, der skaber spontan og personlig underholdning. Ideelt til receptioner, messer og markeder.",
    imageUrl: "https://picsum.photos/seed/walkaround/600/400",
    duration: "Fleksibelt",
    audience: "Alle aldre",
  },
  {
    title: "Voksenshow",
    description: "Bugtaleri er ikke kun for børn! Oplev et show med skarp humor, satire og et glimt i øjet. Et perfekt indslag til firmafesten, julefrokosten eller den runde fødselsdag, der trænger til et unikt og morsomt twist.",
    imageUrl: "https://picsum.photos/seed/voksenshow/600/400",
    duration: "30-45 minutter",
    audience: "Voksne",
  },
  {
    title: "Juleshow",
    description: "Kom i den helt rigtige julestemning med Sines juleshow. Fyldt med nisser, julemagi og sjove historier, er dette show den perfekte underholdning til juletræsfesten i firmaet, institutionen eller den lokale forening.",
    imageUrl: "https://picsum.photos/seed/juleshow/600/400",
    duration: "40 minutter",
    audience: "Familier",
  },
  {
    title: "Alletiders Julefest",
    description: "En komplet julepakke med show, dans om juletræet og uddeling af godteposer. Sine sørger for en festlig og magisk juleoplevelse for børnene, hvor alt er planlagt fra start til slut. ",
    imageUrl: "https://picsum.photos/seed/julefest/600/400",
    duration: "Ca. 2 timer",
    audience: "Børn & familier",
  },
];

/**
 * A page displaying information about the available shows.
 */
const ShowsPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedShow, setSelectedShow] = useState('');

  const handleOpenModal = (showTitle: string) => {
    setSelectedShow(showTitle);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="space-y-12">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-brand-dark font-sans mb-4">Oplev Sines Shows</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Uanset om det er til børn eller voksne, leverer Sine professionel underholdning, der skaber glæde og uforglemmelige minder.
          </p>
        </div>

        <div className="space-y-16">
          {shows.map((show, index) => (
            <div key={index} className={`bg-white rounded-lg shadow-xl overflow-hidden flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <img className="w-full md:w-1/2 h-64 md:h-auto object-cover" src={show.imageUrl} alt={show.title} />
              <div className="p-8 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-brand-dark font-sans mb-4">{show.title}</h2>
                <div className="flex space-x-4 text-sm text-gray-500 mb-4">
                    <span><strong>Varighed:</strong> {show.duration}</span>
                    <span><strong>Målgruppe:</strong> {show.audience}</span>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">{show.description}</p>
                <div className="mt-auto">
                   <Button onClick={() => handleOpenModal(show.title)}>Book Show</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ContactModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        showTitle={selectedShow}
      />
    </>
  );
};

export default ShowsPage;