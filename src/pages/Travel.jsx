import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});


const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const greenIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});


const Travel = () => {
  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <h2 className="text-2xl font-bold text-center mb-4">Places I’ve Visited</h2>
      <p style={{ marginTop: "30px", color: "#FFF" }}>
            The following interactive map describes where I've travelled, and future plans. I hope to fill this map soon!
            </p>

      <MapContainer center={[40, 0]} zoom={1.5} scrollWheelZoom = {false} 
      style={{ height: "500px", width: "100%", maxWidth: "800px", margin: "0 auto", borderRadius: "12px" }}
      worldCopyJump = {false} maxBounds = {[[-90, -180], [90, 180]]}
      maxBoundsViscosity = {1.0}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[43.65107, -79.347015]}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Toronto, ON, Canada</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            My city of residence!
            </p>
            </div>
          </Popup>
        </Marker>

        <Marker position={[41.8832, -87.6324]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jul. 2025</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Chicago, IL, USA</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            This was a short family related trip! This city is by far the most similar to Toronto, ON in terms of
        proximity, city culture, and suburbs. Their deep-dish pizza is a must-try!
            </p>
        <img
        src="chicago-bean.jpg" 
        alt="Chicago Bean"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>


        <Marker position={[40.7128, -74.0060]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jan. 2023</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>New York City, NY, USA</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            Spending time in NYC during New Year's was a blast! Times Square was very busy, but being among tourists made
             navigating the city's subway lines much easier. Highlights of this trip was getting lost in the city core, trying NYC style pizza, 
             and visiting the many POIs (such as the Statue of Liberty, Central Park, and Empire State Building).
            </p>
        <img
        src="nyc-times-square.jpg" 
        alt="Times Square"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

      <Marker position={[38.7071, -77.0369]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jan. 2023</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Washington D.C., USA</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            I stopped by here while on my trip to New York City. It was awesome seeing the Neoclassical architecture of important buildings, and visit 
            the Smithsonian Museum.
            </p>
        <img
        src="capitol-building.jpg" 
        alt="U.S Capitol"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

      <Marker position={[43.0996, -79.0849]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jan. 2025</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Niagara Falls, ON, Canada</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            I visit Niagara Falls often, but the last time I visited was in December to show visiting family. 
            Seeing the falls never gets old, and the reactions of visitors are priceless.
            </p>
        <img
        src="the-falls.jpg" 
        alt="Niagara Falls"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>


        <Marker position={[44.0453, -80.0764]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jun. 2025</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Mono, ON, Canada</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            Mono Cliffs Provincial Park is a moderate trail, but it is quite long. Unfortunately, the 
            hike was cut short because it started raining, but the hike in the rain was well worth it.
            </p>
        <img
        src="mono-cliffs.jpg" 
        alt="Mono Cliffs"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

        <Marker position={[24.7136, 46.6753]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Apr. 2024</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Riyadh, Saudi Arabia</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            Although this trip was short, it was worthwhile. The food is amazing, the people are kind, and the nightlife is
            is bustling. It truly never sleeps. The wilderness is equally as fun, nothing less of sand dunes and camels.
            </p>
        <img
        src="sand-dunes.JPG" 
        alt="Riyadh's Sand Dunes"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

        <Marker position={[21.5292, 39.1611]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>May. 2024</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Jeddah, Saudi Arabia</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            Although this was a short trip, it was a great place to visit. The city has a good residential/city balance, and some cool architecture.
             The photo below is a floating mosque.
            </p>
        <img
        src="floating-mosque.JPG" 
        alt="Jeddah's Floating Mosque"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>


        <Marker position={[17.4065, 78.4772]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>May. 2024</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Hyderabad, India</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            I have been visiting this city for as long as I could remember. It is always fun seeing my grandparents and learning
             more about the city as I get older. Some of my favourite memories are seeing historians' statues, palaces, and the intricate bazaars.
            </p>
        <img
        src="hyderabad.JPG" 
        alt="Charminar"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

        <Marker position={[21.1458, 79.0882]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jun. 2024</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Nagpur, India</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
           Nagpur is known as the center of undivided Hindustan. The city is also known as the orange city nationally (similar to Georgia, USA being known for peaches).
            Spending time in Nagpur is full of family, pets, and shopping. I love visiting every time!
            </p>
        <img
        src="nagpur.JPG" 
        alt="Bulls"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

        <Marker position={[25.2048, 55.2708]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Aug. 2019</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Dubai, UAE</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              Dubai is the city of extravagence. The city manages to fit all of the world's extremes in one place. 
              The Dubai Mall itself requires multiple days to visit it's entirety, and other landmarks require days of their own.
            </p>
        <img
        src="dubai.jpg" 
        alt="Sheikh Zayad Mosque"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

        <Marker position={[51.5072, -0.1276]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jul. 2019</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>London, UK</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            Visiting London is very fun, it shows how old architecture adapts to evolving civilizations. The subway system
             is quite advanced, and it gives me hope for Toronto's TTC lines. It is a must visit, and I hope to 
             visit again soon.
            </p>
        <img
        src="london-underground.jpeg" 
        alt="London Underground"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

        <Marker position={[48.8575, 2.3514]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jul. 2015</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Paris, France</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            I believe this city was quite fast paced, and I was young when I visited. I feel that I may experience this city better if I went now, but seeing the Eiffel Tower 
            in person was breathtaking. The nightlife is also busy, but is geared towards adults. The city is definitely glamorized in media.
            </p>
        <img
        src="eiffel-tower.jpeg" 
        alt="Eiffel Tower"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>


        <Marker position={[25.2854, 51.5310]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jun. 2024</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Doha, Qatar</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            Qatar, as a country, is quite small. Nevertheless, I enjoyed my short stay here. Qatari breakfasts were new to me, and 
            it gave me a new outlook on the meal. The Qatari public is very hospitable, and it was fun seeing where the 2022 FIFA World Cup took place. 
            </p>
        <img
        src="doha-food.jpeg" 
        alt="Food in Doha"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

        <Marker position={[18.9582, 72.8321]} icon={redIcon}>
        <Popup>
          <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h3 style={{ margin: 0, fontSize: "10px" }}>Jul. 2019</h3>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Mumbai, India</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
            Mumbai is one of the country's biggest cities, and it is also star studded. There are many Bollywood stars' 
            residences here, and huge shopping malls too. Being a coastal city, the climate is equally as warm as it is humid.
            There are beautiful sites of rich history, including Kanheri Caves (built in the 1st century).
            </p>
        <img
        src="kanheri-mumbai.jpeg" 
        alt="Kanheri Caves"
        style={{ width: "100%", height: "100%", margin: "1px 0", borderRadius: "4px" }}
      />
            </div>
        </Popup>
      </Marker>

       <Marker position={[25.7617, -80.1918]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Miami, FL, USA</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[34.0549, -118.2426]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Los Angeles, CA, USA</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

        <Marker position={[-22.9068, -43.1729]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}> Rio de Janeiro, Brazil</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[30.0444, 31.2357]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Cairo, Egypt</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[41.0082, 28.9784]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Istanbul, Turkey</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[-33.9221, 18.4231]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Cape Town, South Africa</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>            </div>
          </Popup>
        </Marker>

       <Marker position={[-20.3, 57.5833]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Mauritius Island, Mauritius</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[40.4167, -3.7033]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Madrid, Spain</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[41.8967, 12.4822]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Rome. Italy</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[59.3327, 18.0656]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Stockholm, Sweden</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[52.3676, 4.9041]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Amsterdam, the Netherlands</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[-6.1944, 106.8229]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Jakarta, Indonesia</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[-33.8727, 151.2057]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Sydney, Australia</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[-36.8509, 174.7645]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Auckland New Zealand</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[35.6764, 139.65]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Tokyo, Japan</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>

       <Marker position={[-33.4489, -70.6693]} icon={greenIcon}>
          <Popup>
            <div style={{ maxWidth: "220px", maxHeight: "180px", overflowY: "auto", paddingRight: "5px" }}>
            <h2 style={{ margin: 0, fontSize: "18px" }}>Santiago, Chile</h2>
            <p style={{ marginTop: "4px", color: "#555" }}>
              I would love to visit soon!
            </p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default Travel;
