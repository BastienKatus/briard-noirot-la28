// Les fichiers sont dans src/assets/photos/. Pour ajouter une photo : la déposer dans ce dossier,
// puis l'ajouter à un album ci-dessous (l'ordre de la liste est l'ordre d'affichage).

export interface GalleryPhoto {
	file: string;
	alt: string;
	caption?: string;
}

export interface Album {
	id: string;
	title: string;
	description: string;
	photos: GalleryPhoto[];
}

const antalya = 'Beach Sprint Finals 2025, Antalya';

export const albums: Album[] = [
	{
		id: 'antalya-2025',
		title: 'World Rowing Beach Sprint Finals 2025',
		description: 'Antalya (Turquie) : sprint sur le sable, départs sous l’arche et podiums mondiaux en équipe de France.',
		photos: [
			{ file: 'antalya-2025-equipe-france.jpg', alt: 'Trois rameurs de l’équipe de France, médaille au cou, devant les drapeaux', caption: antalya },
			{ file: 'antalya-2025-sprint-1.jpg', alt: 'Chloé Briard s’élance en courant sur le sable', caption: antalya },
			{ file: 'antalya-2025-medailles-2.jpg', alt: 'Duo français médaillé, drapeau tricolore déployé', caption: antalya },
			{ file: 'antalya-2025-arche-1.jpg', alt: 'Départ en course sous l’arche World Rowing', caption: antalya },
			{ file: 'antalya-2025-podium-4.jpg', alt: 'Podium du double mixte sur la plage d’Antalya', caption: antalya },
			{ file: 'antalya-2025-portrait-chloe.jpg', alt: 'Portrait de Chloé Briard en tenue de l’équipe de France', caption: antalya },
			{ file: 'antalya-2025-sortie-tente.jpg', alt: 'Chloé Briard sort de la zone d’appel', caption: antalya },
			{ file: 'antalya-2025-podium-1.jpg', alt: 'Podium avec les médaillés américains, lituaniens et français', caption: antalya },
			{ file: 'antalya-2025-bouquets.jpg', alt: 'Deux rameurs français souriants, bouquet à la main', caption: antalya },
			{ file: 'antalya-2025-arche-2.jpg', alt: 'Rameuse au départ, en appui sur le sable', caption: antalya },
			{ file: 'antalya-2025-medailles-1.jpg', alt: 'Duo français médaillé avec les mascottes de la compétition', caption: antalya },
			{ file: 'antalya-2025-podium-3.jpg', alt: 'Podium « Glory awaits you » avec les drapeaux des nations', caption: antalya },
			{ file: 'antalya-2025-sprint-2.jpg', alt: 'Chloé Briard en pleine foulée vers le bateau', caption: antalya },
			{ file: 'antalya-2025-depart.jpg', alt: 'Rameuse accroupie dans les starting-blocks de sable', caption: antalya },
			{ file: 'antalya-2025-podium-2.jpg', alt: 'Vue large du podium des Beach Sprint Finals', caption: antalya },
		],
	},
	{
		id: 'en-mer',
		title: 'En mer',
		description: 'Entraînements et courses : double, solo et bateaux d’équipage, du lever du jour aux vagues de la compétition.',
		photos: [
			{ file: 'double-lever-du-jour.jpg', alt: 'Double en mer calme au lever du jour, reflets sur l’eau' },
			{ file: 'duo-en-mer.jpg', alt: 'Double mixte lancé à pleine vitesse dans les vagues' },
			{ file: 'double-mixte-mer-1.jpg', alt: 'Double mixte en tenues de l’équipe de France' },
			{ file: 'vincent-en-mer.jpg', alt: 'Vincent Noirot en solo sur une mer calme' },
			{ file: 'c4x-france-1.jpg', alt: 'Quatre de couple barré français dans les gerbes d’eau' },
			{ file: 'double-mixte-mer-2.jpg', alt: 'Double mixte en tenues de l’équipe de France, gros plan' },
			{ file: 'depart-plage.jpg', alt: 'Mise à l’eau depuis la plage sous un ciel bleu' },
			{ file: 'solo-mer.jpg', alt: 'Rameur en solo, tenue de l’équipe de France' },
			{ file: 'c4x-france-3.jpg', alt: 'Équipage français en pleine course' },
			{ file: 'course-plage.jpg', alt: 'Course sur la plage au pied d’une digue' },
			{ file: 'c4x-france-2.jpg', alt: 'Quatre de couple barré français, drapeaux tricolores à l’arrière' },
			{ file: 'equipe-france-dans-l-eau.jpg', alt: 'Cinq rameurs de l’équipe de France posent dans l’eau' },
			{ file: 'solo-mer-calme.jpg', alt: 'Rameur en solo sur une mer d’huile, pelle aux couleurs de la France' },
			{ file: 'sortie-bateau-plage.jpg', alt: 'Rameur de l’équipe de France bondit de son bateau vers la plage' },
			{ file: 'solo-contre-jour.jpg', alt: 'Silhouette d’un rameur en solo à contre-jour, soleil bas sur la mer' },
			{ file: 'portage-bateau-plage.jpg', alt: 'Rameur de l’équipe de France porte l’avant de son bateau au bord de l’eau' },
			{ file: 'solo-bord-de-plage.jpg', alt: 'Rameur de l’équipe de France assis dans son solo au bord de l’eau' },
			{ file: 'portrait-casquette-swift.jpg', alt: 'Portrait d’un rameur en casquette Swift Racing et lunettes de soleil' },
			{ file: 'casquette-swift-racing.jpg', alt: 'Casquette Swift Racing vue de dos' },
			{ file: 'chloe-solo-bouees.jpg', alt: 'Chloé Briard en solo, bouées jaunes du parcours derrière elle' },
			{ file: 'chloe-gerbe-ecume.jpg', alt: 'Chloé Briard traverse une gerbe d’écume' },
			{ file: 'double-mixte-vague.jpg', alt: 'Double mixte français devant une vague qui déferle' },
			{ file: 'chloe-sprint-sable.jpg', alt: 'Chloé Briard sprinte sur le sable' },
			{ file: 'chloe-double-vagues.jpg', alt: 'Chloé Briard et son coéquipier franchissent les vagues en double mixte' },
			{ file: 'embarquement-vagues.jpg', alt: 'Rameuse de l’équipe de France saute dans son bateau au milieu des vagues' },
			{ file: 'double-mixte-mer-calme.jpg', alt: 'Double mixte français sur une mer calme, pelles tricolores' },
			{ file: 'chloe-passage-vague.jpg', alt: 'Chloé Briard passe une vague en double, l’écume jaillit autour d’elle' },
			{ file: 'double-mixte-deferlante.jpg', alt: 'Double mixte français pris dans une déferlante, bateau World Rowing' },
			{ file: 'rameuse-saut-vagues.jpg', alt: 'Rameuse de l’équipe de France bondit dans les vagues' },
			{ file: 'double-bouee-red-bull.jpg', alt: 'Double français contourne une bouée devant une plage bondée' },
			{ file: 'double-mixte-bouee-dos.jpg', alt: 'Double mixte français vu de dos, près d’une bouée rouge' },
			{ file: 'double-mixte-cote-rocheuse.jpg', alt: 'Double mixte français dans les vagues, côte rocheuse en arrière-plan' },
			{ file: 'chloe-solo-vague-face.jpg', alt: 'Chloé Briard en solo face à une vague qui se brise' },
			{ file: 'chloe-solo-retour-plage.jpg', alt: 'Chloé Briard en solo revient vers la plage, pelles déployées' },
			{ file: 'chloe-solo-bouee-jaune.jpg', alt: 'Chloé Briard en solo franchit une vague devant une bouée jaune' },
			{ file: 'chloe-solo-deferlante.jpg', alt: 'Chloé Briard en solo traverse une déferlante, bouée jaune derrière elle' },
			{ file: 'chloe-sortie-bateau-vagues.jpg', alt: 'Chloé Briard saute de son solo au milieu des vagues' },
			{ file: 'chloe-course-bord-eau.jpg', alt: 'Chloé Briard court dans l’eau le long de son bateau, aviron en main' },
			{ file: 'chloe-solo-houle.jpg', alt: 'Chloé Briard en solo sur la houle, lumière du soir' },
			{ file: 'chloe-solo-profil-ecume.jpg', alt: 'Chloé Briard en solo, de profil, dans l’écume d’une vague' },
			{ file: 'chloe-solo-au-large.jpg', alt: 'Chloé Briard au large en solo, bouée jaune du parcours, ciel doré' },
			{ file: 'vincent-portrait-casque.jpg', alt: 'Portrait de Vincent Noirot, casque et lunettes, maillot de l’équipe de France' },
			{ file: 'vincent-solo-vagues.jpg', alt: 'Vincent Noirot en solo dans les vagues' },
			{ file: 'vincent-solo-regard-plage.jpg', alt: 'Vincent Noirot dans son solo, regard tourné vers la plage' },
			{ file: 'vincent-solo-gite-vague.jpg', alt: 'Vincent Noirot en solo, bateau incliné dans une vague' },
			{ file: 'vincent-solo-de-dos.jpg', alt: 'Vincent Noirot vu de dos en solo, maillot FRA, face aux vagues' },
			{ file: 'vincent-solo-bord-eau.jpg', alt: 'Vincent Noirot assis dans son solo Swift Racing au bord de l’eau' },
			{ file: 'vincent-bord-de-mer-montagne.jpg', alt: 'Vincent Noirot au bord de l’eau près de son bateau, montagne en arrière-plan' },
			{ file: 'chloe-vincent-plage.jpg', alt: 'Chloé Briard et Vincent Noirot assis côte à côte sur la plage' },
			{ file: 'chloe-chariot-bateau.jpg', alt: 'Chloé Briard installe son bateau Swift Racing sur son chariot, sur la plage' },
			{ file: 'coucher-soleil-mer.jpg', alt: 'Coucher de soleil sur la mer, reflet doré sur l’eau' },
			{ file: 'ciel-embrase-mer.jpg', alt: 'Ciel rouge orangé au-dessus de la mer, toit de tuiles bleues et blanches au premier plan' },
			{ file: 'ciel-embrase-residence.jpg', alt: 'Ciel embrasé au-dessus d’une résidence en bord de mer' },
		],
	},
	{
		id: 'podiums',
		title: 'Podiums & équipe de France',
		description: 'Championnats de France et rendez-vous internationaux d’aviron de mer.',
		photos: [
			{ file: 'coastal-equipe-france.jpg', alt: 'Équipe de France médaillée, drapeau tricolore', caption: 'Coastal Championships' },
			{ file: 'podium-france-femmes.jpg', alt: 'Podium féminin avec le fanion de la Fédération française d’aviron', caption: 'Championnats de France 2026' },
			{ file: 'podium-international.jpg', alt: 'Podium international avec les drapeaux français, italien et britannique' },
			{ file: 'podium-france-hommes.jpg', alt: 'Podium masculin avec le fanion de la Fédération française d’aviron', caption: 'Championnats de France 2026' },
			{ file: 'coastal-podium.jpg', alt: 'Podium des Coastal Championships avec les équipes médaillées', caption: 'Coastal Championships' },
			{
				file: 'mondiaux-mer-2023-podium.jpg',
				alt: 'Podium du double mixte aux championnats du monde d’aviron de mer : Vincent Noirot et sa coéquipière, médaillés d’argent, à gauche',
				caption: 'Mondiaux d’aviron de mer 2023, Barletta',
			},
			{
				file: 'heraklion-2023-podium.jpg',
				alt: 'Vincent Noirot, médaille de bronze, sur le podium du solo homme des Jeux méditerranéens de plage',
				caption: 'Jeux méditerranéens de plage 2023, Heraklion',
			},
			{ file: 'accolade-equipe-france.jpg', alt: 'Accolade entre deux rameurs de l’équipe de France après une course World Rowing' },
			{
				file: 'pharoes-2026-medailles.jpg',
				alt: 'Mathis Nottelet et Chloé Briard montrent leur médaille devant le panneau du Pharoes Trophy',
				caption: 'Pharoes Trophy 2026, Oeiras',
			},
			{ file: 'chloe-ergometre.jpg', alt: 'Chloé Briard à l’ergomètre, en tenue de l’équipe de France' },
		],
	},
];
