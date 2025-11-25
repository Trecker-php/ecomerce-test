'use client'

import { useEffect, useRef, useState } from 'react';
import Navbar from "../components/navbar/Navbar";
import { nameRegex, phoneRegex, emailRegex } from '../utils/regex';
import AlertModal from '../components/alert/AlertModal';
import Script from 'next/script';
import { APIProvider, useMapsLibrary, InfoWindow, Map, Marker, AdvancedMarker, Pin, useMap } from '@vis.gl/react-google-maps';
import { getLocationData, nerbyStores } from '../api/requests';


const ContactDetails = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [stores, setStores] = useState<{ stock_warehouse_id: number; slug_store: string; name: string }[]>([]);
    //  const [stores, setStores] = useState<{ store_id: number; slug_store: string; name_store: string }[]>([]);
    const [departments, setDepartments] = useState<{ departament_id: number; slug_departament: string; name_departament: string; email: string }[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    const [AcuarioTiendas, setAcuarioTiendas] = useState<Array<{ name: string; lat: number; lng: number;desc:string;img:string[] }>>([])


    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        // Find the selected store and department
        const selectedStore = stores.find(store => store.slug_store === formData.get('sucursal'));
        const selectedDepartment = departments.find(dept => dept.slug_departament === formData.get('correo_departamento'));

        const data = {
            name_store: selectedStore?.name || '',
            name_departament: selectedDepartment?.name_departament || '',
            email_departament: selectedDepartment?.email || '',
            user_name: formData.get('name') as string,
            user_phone: formData.get('phone') as string,
            user_email: formData.get('email') as string,
            report_title: formData.get('subject') as string,
            report_message: formData.get('message') as string,
        };

        try {
            setIsLoading(true);
            const response = await fetch('http://localhost:3030/reports', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();
            if (result.status === 201) {
                setIsLoading(false);
                setIsAlertOpen(true);
                setAlertMessage('Mensaje enviado correctamente');
            } else {
                setIsLoading(false);
                setIsAlertOpen(true);
                setAlertMessage('Verifica los datos ingresados');
            }
        } catch (error) {
            setIsLoading(false);
            setIsAlertOpen(true);
            setAlertMessage('Ocurrió un error al enviar el mensaje');
        }
    }

    useEffect(() => {
        const fetchStores = async () => {
            const response = await fetch('http://localhost:3030/stores');
            const result = await response.json();
            if (result.status === 200) {
                setStores(result.data);
            }
        };

        const fetchDepartments = async () => {
            const response = await fetch('http://localhost:3030/departaments');
            const result = await response.json();
            if (result.status === 200) {
                setDepartments(result.data);
            }
        };

        const verifyToken = async () => {
            const response = await fetch('http://localhost:3030/auth/verify-token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token: localStorage.getItem('token') }),
            });

            const result = await response.json();

            if (result.success) {
                setIsLoggedIn(true);
                setFirstName(result.data.user.first_name + ' ' + result.data.user.last_name);
                setEmail(result.data.user.email);
                setPhone(result.data.user.telephone);
            } else {
                setIsLoggedIn(false);
            }
        };



        fetchStores();
        fetchDepartments();
        verifyToken();

    }, []);

    useEffect(() => {
        const setAcuario = async () => {
            const data = await getLocationData();

            const filtered = data.map((item: any) => ({
                name: item.shop_name,
                lat: parseFloat(item.lat),
                lng: parseFloat(item.lng),
                desc: item.description,
                img: item.img
            }));

            setAcuarioTiendas(filtered);
        }
        setAcuario();
    }, [])
        console.log(AcuarioTiendas, "tiendas de acuario desde use effect")

    const destinations = AcuarioTiendas.map(tienda => `${tienda.lat},${tienda.lng}`).join('|');
    function Geocoding() {
        const geocodingAPIloaded = useMapsLibrary("geocoding")
        const [Service, setService] = useState<google.maps.Geocoder>()
        const [result, setResult] = useState<google.maps.GeocoderResult>()
        const [address, setAddress] = useState()
        const [center, setcenter] = useState({ lat: 0, lng: 0 })
        const [open, setopen] = useState(false)


        useEffect(() => {
            if (!geocodingAPIloaded) return;
            setService(new window.google.maps.Geocoder())
        }, [geocodingAPIloaded])

        useEffect(() => {
            if (!Service) return;
            navigator.geolocation.getCurrentPosition(async (position) => {
                const lat = position.coords.latitude
                const lng = position.coords.longitude

                const origin = `${lat},${lng}`
                setcenter({ lat, lng })
                const store = await nerbyStores(origin, destinations)
                if (store) setAddress(store.closestStore)

            },
            )

        }, [Service])

        useEffect(() => {
            if (!Service || !address) return;

            Service.geocode({ address }, (results, status) => {
                if (status === 'OK' && results) {
                    setResult(results[0])

                }
            })
        }, [address])

        if (!Service) return <div>nada</div>;

        return (
            <div>
                <Map
                    mapId="8b12dd8a16d59fc52d16f27c"
                    defaultCenter={center}
                    defaultZoom={15}
                    gestureHandling='greedy'
                    mapTypeControl={false}
                    fullscreenControl={false}
                    style={{ width: '100%', height: '400px' }}>
                    <AdvancedMarker position={center} onClick={() => setopen(!open)}>
                        <Pin
                            background={"bg-acuario-blue"}
                        ></Pin>
                    </AdvancedMarker>
                    <Directions origin={center} store={{
                        lat: result?.geometry.location.lat() || 0,
                        lng: result?.geometry.location.lng() || 0
                    }}></Directions>
                    {open && <InfoWindow position={center} >
                        <div className="bg-white w-full rounded-lg shadow-md ">
                            <h2 className="text-md top-0 left-0 font-bold">Tu ubicacion</h2>
                        </div>
                    </InfoWindow>
                    }
                </Map>

            </div>
        )
    }

    function Directions({ origin, store }: { origin: any, store: { lat: number; lng: number } }) {
        const map = useMap()
        const routesLibrary = useMapsLibrary("routes")
        const [directionsService, setDirectionsService] = useState<google.maps.DirectionsService>()
        const [directionsRenderer, setDirectionsRenderer] = useState<google.maps.DirectionsRenderer>()
        const [routes, setroutes] = useState<any>()
        const [ShopName, setShopName] = useState<string>("")
        const [index, setindex] = useState(0)
        const selected = routes?.[index]
        const legs = selected?.legs[0]

        const closest = store
        const center = origin
        const polyline = new google.maps.Polyline({
            path: [],
            strokeColor: 'bg-acuario-blue',
            strokeOpacity: 6.0,
            strokeWeight: 5,
            map: map,
        })

        const endmarker = document.createElement('div');
        endmarker.className = 'bg-acuario-blue w-14 h-14 rounded-full';
        endmarker.innerHTML = '<div class="bg-white w-2 h-2 rounded-full m-1"> AAAAAAAA</div>';

        useEffect(() => {
            if (!map || !routesLibrary) return;

            setDirectionsService(new routesLibrary.DirectionsService())
            setDirectionsRenderer(new routesLibrary.DirectionsRenderer({ map, suppressMarkers: true }))

        }, [map, routesLibrary])

        useEffect(() => {
            if (!directionsService || !directionsRenderer) return;
            if (!store || !center) return;


            const originPos = center
            const destinationPos = closest
            if (originPos.lat === 0 && originPos.lng === 0) return;
            if (destinationPos.lat === 0 && destinationPos.lng === 0) return;
            directionsService.route(
                {
                    origin: originPos,
                    destination: destinationPos,
                    travelMode: google.maps.TravelMode.WALKING,
                },
                (result, status) => {
                    if (status === google.maps.DirectionsStatus.OK && result) {
                        directionsRenderer.setDirections(result);
                        setroutes(result.routes)

                        const marker = new google.maps.marker.AdvancedMarkerElement({
                            position: destinationPos,
                            map: map,
                            title: AcuarioTiendas.find(t => t.lat === destinationPos.lat && t.lng === destinationPos.lng)?.name || "Acuario test" ,
                        });

                        const infowindow = new google.maps.InfoWindow({
                            content: `<div class="bg-white w-1/2 right-0 top-0 h-1/2 rounded-lg shadow-md p-2">
                            <h2 class="text-md top-0 left-0 font-bold">Tienda Acuario</h2>
                            <p>PRUEBA HOLAAAAAAAAAAAA<p>
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQfrKED_wwy84qnHFJ7_e_uK-n5a2GmJSQEA&s" alt="Acuario Logo" class="w-20 h-auto"/>
                            <p><p>
                        </div>`,
                        })

                        marker.addEventListener("click", () => {
                            infowindow.open({
                                anchor: marker,
                                map,
                            });
                        });

                        setShopName(marker.title || "")

                        const anim = result.routes[0].overview_path
                        animateroute(anim)
                    } else {
                        console.error(`error fetching directions`, result, status);
                    }
                }
            );
        }, [directionsService, directionsRenderer, center, closest])
        if (!legs) return null


        function animateroute(anim: any) {
            let count = 0
            const interval = setInterval(() => {
                if (count >= anim.length) {
                    clearInterval(interval)
                } else {
                    polyline.getPath().push(anim[count])
                    count++
                }
            }, 20)
        }

        return (
            <div>
                <div className='absolute top-0 right-0 mr-6 mt-6 w-1/4 h-auto rounded-sm shadow-lg p-6 bg-acuario-blue font-bold'>
                    <h1 className='bold'>Tienda mas cercana</h1>
                    <h1>{selected.summary}</h1>
                    <p>{legs.start_address.split(",")[0]} hacia {legs.end_address.split(",")[0]}</p>
                    <p>Distancia: {legs.distance?.text}</p>
                    <p>Llegas en: {legs.duration?.text} caminando</p>
                </div>
                <div className='absolute top-0 left-0 end-0 mr-6 w-1/4 h-full rounded-sm shadow-lg p-6 bg-white font-bold'>
                    <img className='top-0 w-full' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZaLeehs-xqPTYNwgW-Y5zwM-Ek1KcSE3LsA&s'></img>
                    <h1>{ShopName}</h1>


                </div>
            </div>
        )

    }


    return (
        <div className="min-h-screen">
            <Navbar />
            <div className="rounded-lg overflow-hidden shadow-md w-full h-full">

                <div>
                    <APIProvider apiKey={process.env.NEXT_PUBLIC_MAPS_KEY || ''}>
                        <Geocoding></Geocoding>
                    </APIProvider>

                </div>

            </div>

            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8">Detalles de contacto</h1>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold mb-4">Nuestra ubicacion</h2>
                        <p className="flex items-center mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            Av. Juarez 3243-OTE, Nuevo Torreón, <br />27060 Torreón, Coah.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-semibold mb-4">Llamanos</h2>
                        <p className="flex items-center mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            +52 1 871 718 3868
                        </p>
                        <p className="flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            +52 1 55 5321 2500
                        </p>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Comunicate con nosotros</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Nombre</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={isLoggedIn ? `${firstName} ${lastName}` : `${firstName} ${lastName}`}
                                onChange={(e) => {
                                    if (!isLoggedIn) {
                                        const [newFirstName, ...rest] = e.target.value.split(' ');
                                        setFirstName(newFirstName);
                                        setLastName(rest.join(' '));
                                    }
                                }}
                                className="w-full px-3 py-2 border rounded-lg"
                                readOnly={isLoggedIn}
                            />
                        </div>
                        <div className='mb-4'>
                            <label htmlFor="sucursal" className="block text-gray-700 font-bold mb-2">Sucursal a la que se quiere contactar</label>
                            <select id="sucursal" name="sucursal" className="w-full px-3 py-2 border rounded-lg">
                                <option value="">Seleccione una sucursal</option>
                                {stores.map(store => (
                                    <option key={store.stock_warehouse_id} value={store.slug_store}>
                                        {store.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className='mb-4'>
                            <label htmlFor="correo_departamento" className="block text-gray-700 font-bold mb-2">Departamento</label>
                            <select id="correo_departamento" name="correo_departamento" className="w-full px-3 py-2 border rounded-lg">
                                <option value="">Seleccione un departamento</option>
                                {departments.map(dept => (
                                    <option key={dept.departament_id} value={dept.slug_departament}>
                                        {dept.name_departament}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className='mb-4'>
                            <label htmlFor="phone" className='block text-gray-700 font-bold mb-2'>Telefono</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={phone}
                                required
                                onChange={(e) => !isLoggedIn && setPhone(e.target.value)}
                                className='w-full px-3 py-2 border rounded-lg'
                                readOnly={isLoggedIn}
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={email}
                                onChange={(e) => !isLoggedIn && setEmail(e.target.value)}
                                className="w-full px-3 py-2 border rounded-lg"
                                readOnly={isLoggedIn}
                            />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="subject" className="block text-gray-700 font-bold mb-2">Titulo</label>
                            <input type="text" id="subject" required name="subject" className="w-full px-3 py-2 border rounded-lg" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Mensaje</label>
                            <textarea id="message" required name="message" rows={4} className="w-full px-3 py-2 border rounded-lg"></textarea>
                        </div>
                        <button type="submit" className="bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300">Enviar</button>
                    </form>
                </div>
            </div>
            <AlertModal
                isOpen={isAlertOpen}
                onClose={() => setIsAlertOpen(false)}
                message={alertMessage}
            />
            {isLoading && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
                    <div className="text-white">
                        <h2>Cargando...</h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContactDetails;