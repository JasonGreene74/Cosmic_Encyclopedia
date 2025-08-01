import React from 'react';
import { useParams } from 'react-router-dom';
import NavigateBackButton from './NavigateBackButton';

// Displays information about a celestial object based on the current route.  Info gathered from Google search.

const celestialObjects = {
	planets: {
		title: 'Planets',
		content: [
			'Our Solar System has eight planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. These planets are categorized into terrestrial planets (Mercury, Venus, Earth, and Mars) and giant planets (Jupiter, Saturn, Uranus, and Neptune). Planets orbit a star, like our Sun, and are massive enough to be rounded by their own gravity.',
			"Here's a bit more about each:",
			'Terrestrial Planets:',
			'Mercury: Innermost planet, small and rocky, with a thin atmosphere.',
			'Venus: Second planet from the Sun, shrouded in thick clouds, very hot.',
			'Earth: Our home, third planet from the Sun, the only planet known to harbor life.',
			'Mars: Fourth planet, known as the "Red Planet," has a thin atmosphere and evidence of past water.',
			'Giant Planets:',
			'Jupiter: Largest planet in the solar system, a gas giant with a prominent Great Red Spot storm.',
			'Saturn: Known for its prominent ring system, also a gas giant.',
			'Uranus: An ice giant, known for its tilted axis of rotation.',
			'Neptune: Farthest planet from the Sun, another ice giant, with strong winds.',
		],
	},
	stars: {
		title: 'Stars',
		content: [
			'Stars are luminous spheres of plasma, held together by gravity, that primarily consist of hydrogen and helium. They produce energy through nuclear fusion, fusing hydrogen into helium and heavier elements. Stars vary in size, color, and luminosity, and their life cycles can range from millions to trillions of years.',
			"Here's a more detailed look at stars:",
			'1. Composition and Structure: Stars are made of plasma, a superheated state of matter where electrons are stripped from atoms, creating a mix of ions and free electrons. The primary elements in stars are hydrogen and helium, with smaller amounts of other elements formed during their life cycle. Gravity holds the star together, while the outward pressure from nuclear fusion counteracts gravity, preventing the star from collapsing.',
			'2. Energy Production: Stars generate energy through nuclear fusion, where lighter atomic nuclei combine to form heavier nuclei, releasing energy in the process. In most stars, the primary fusion reaction is the conversion of hydrogen into helium. As stars age, they fuse heavier elements like helium into carbon, then carbon into oxygen, and so on, until they reach iron.',
			'3. Stellar Evolution: Stars are born in vast clouds of gas and dust called nebulae. Gravity causes these clouds to collapse, forming protostars, which eventually ignite nuclear fusion and become true stars. The life cycle of a star depends on its mass. Smaller stars can live for trillions of years, while massive stars have much shorter lifespans. Eventually, stars exhaust their nuclear fuel and evolve into various end-of-life stages, such as white dwarfs, neutron stars, or black holes.',
			'4. Characteristics: Luminosity: Stars vary in brightness, with some being incredibly luminous and others relatively faint. Color: A star\'s color indicates its surface temperature. Blue/white stars are the hottest, yellow stars like our Sun are medium-temperature, and red stars are cooler. Size: Stars come in a wide range of sizes, from small dwarfs to massive supergiants. Age: Stars can be incredibly old, dating back to the early universe, or relatively young.',
			'5. Star Groups and Classifications: Constellations: Groups of stars that appear close together in the sky, though they may not actually be physically close to each other. Galaxies: Massive collections of stars, gas, dust, and dark matter held together by gravity. Spectral Classification: Stars are classified based on their temperature and luminosity using the Morgan-Keenan (MK) system, which includes classes like O, B, A, F, G, K, M, and L.',
		],
	},
	galaxies: {
		title: 'Galaxies',
		content: [
			'Galaxies are vast systems of stars, gas, dust, and dark matter, all held together by gravity. They come in various shapes and sizes, with the three main types being spiral, elliptical, and irregular. Our own galaxy, the Milky Way, is a barred spiral galaxy, and it contains our solar system.',
			"Here's a more detailed look:",
			'Key Characteristics of Galaxies:',
			'Composition: Galaxies are made up of stars, gas (mostly hydrogen and helium), dust, and dark matter.',
			'Gravity: Gravity is the force that binds galaxies together and dictates their structure and movement.',
			'Supermassive Black Holes: Most large galaxies have a supermassive black hole at their center.',
			'Vast Sizes: Galaxies range from dwarf galaxies with millions of stars to giant galaxies with trillions of stars, according to Space Facts.',
			"Vast Numbers: It's estimated that there are about two trillion galaxies in the observable universe, says National Geographic.",
			'Types of Galaxies:',
			'Spiral Galaxies: These galaxies have a central bulge and spiral arms extending outward, like our Milky Way. They are characterized by active star formation and are typically blue in color due to the presence of young, hot stars, according to the Canadian Space Agency.',
			'Elliptical Galaxies: These galaxies are elliptical or spherical in shape, lacking prominent spiral arms or a distinct disk. They tend to be redder in color due to older stars and less active star formation.',
			"Irregular Galaxies: These galaxies don't have a defined shape and often appear chaotic. They are typically smaller and may be the result of galactic collisions or interactions, according to NASA Science.",
			'Further Exploration:',
			'Galaxy Clusters: Galaxies are often grouped together into clusters and superclusters, held together by gravity.',
			'Galaxy Evolution: Galaxies evolve over time through mergers, collisions, and interactions with other galaxies, says the Wikipedia article on Galaxy formation and evolution.',
			'Dark Matter: Dark matter makes up a significant portion of a galaxy\'s mass and plays a crucial role in its structure and evolution, although it is not directly observable.',
		],
	},
	sun: {
		title: 'Sun',
		content: [
			"The Sun is our solar system's star, a massive ball of hot gas, primarily hydrogen and helium, located at the center. It is approximately 4.5 billion years old and is crucial for life on Earth, providing light and heat. The Sun is much larger than Earth, with a diameter about 109 times Earth's, and contains 99.86% of the solar system's mass.",
			"Here's a more detailed look:",
			"Age and Size: The Sun is about 4.5 billion years old. It's a yellow dwarf star, and its radius is approximately 695,700 kilometers. It's large enough that about 1.3 million Earths could fit inside.",
			"Composition and Energy: The Sun is primarily composed of hydrogen (about 92.1%) and helium (7.9%). Its energy is generated through nuclear fusion in its core, where hydrogen atoms fuse to form helium, releasing tremendous amounts of energy.",
			"Structure: The Sun has a layered structure, including the core, radiative zone, convective zone, photosphere (visible surface), chromosphere, and corona (outer atmosphere).",
			"Solar Activity: The Sun exhibits various forms of activity, including solar flares, coronal mass ejections, and sunspots, which are all related to the Sun's magnetic field.",
			"Importance to Earth: The Sun provides the light and heat necessary for life on Earth, drives weather patterns, and influences climate. It is the dominant source of energy for our planet.",
		],
	},
	earth: {
		title: 'Earth',
		content: [
			'Earth is the third planet from the Sun, and is the only known planet in our solar system to support life. It has a diameter of roughly 7,926 miles and orbits the Sun in approximately 365.25 days. Earth\'s atmosphere is primarily nitrogen and oxygen, and its surface is about 70% water.',
			"Here's a more detailed look at some key aspects of Earth:",
			'Size and Orbit:',
			'Diameter: 7,926 miles (12,756 kilometers)',
			'Distance from the Sun: Approximately 93 million miles (150 million kilometers)',
			'Orbital Period: 365.25 days (one year)',
			'Rotational Period: 24 hours (one day)',
			'Atmosphere:',
			'Composition: Primarily nitrogen (78%) and oxygen (21%), with other gases like argon, carbon dioxide, and water vapor.',
			'Function: Provides breathable air, protects from harmful solar radiation, and helps regulate temperature.',
			'Surface:',
			'Water: About 70% of the surface is covered by oceans, seas, lakes, and rivers.',
			'Land: The remaining part of the surface includes continents, mountains, deserts, forests, and plains.',
			'Internal Structure:',
			'Crust: The outermost layer, composed of rock, soil, and water.',
			'Mantle: A thick layer of hot, melted rock below the crust.',
			'Outer Core: A liquid layer made of iron and nickel.',
			'Inner Core: A solid, super-hot sphere of iron and nickel.',
			'Other Interesting Facts:',
			'Earth has a magnetic field that protects it from harmful solar wind.',
			'The Earth has one moon.',
			'Earth has experienced multiple ice ages.',
			"The Earth's magnetic field is weakening and has shifted significantly in the past, even reversing polarity according to the Bahrain Space Agency.",
		],
	},
};

const CelestialObjectPage = () => {
	const { objectId } = useParams();
	const object = celestialObjects[objectId] || { title: 'Not Found', content: 'This celestial object does not exist.' };

	return (
		<div>
			<NavigateBackButton />
			<h1>{object.title}</h1>
			{object.content.map((paragraph, index) => (
				<p key={index}>{paragraph}</p>
			))}
		</div>
	);
};

export default CelestialObjectPage;