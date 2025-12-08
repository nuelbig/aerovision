(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/map/EnhancedAirportMap.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EnhancedAirportMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/mapbox-gl/dist/mapbox-gl.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
// Couleurs Material Design pour chaque type de location
const locationColors = {
    gate: "#1976d2",
    checkin: "#0288d1",
    security: "#f57c00",
    customs: "#7b1fa2",
    toilet: "#00897b",
    restaurant: "#e64a19",
    shop: "#c2185b",
    information: "#388e3c",
    exit: "#616161",
    entrance: "#424242",
    lounge: "#d4af37",
    baggage: "#5d4037",
    parking: "#455a64",
    medical: "#d32f2f",
    prayer: "#512da8",
    smoking: "#757575",
    atm: "#00796b",
    wifi: "#0097a7",
    charging: "#fbc02d"
};
function EnhancedAirportMap({ locations, selectedLocation, onLocationSelect, showRoute, currentFloor = 0 }) {
    _s();
    const mapContainer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const markers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const [mapLoaded, setMapLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedAirportMap.useEffect": ()=>{
            if (!mapContainer.current || map.current) return;
            const token = ("TURBOPACK compile-time value", "pk.eyJ1IjoiYm9iMTIxMyIsImEiOiJjbWVlcXc3MzcwajN2MmxzYXVka3VxM2hoIn0.UPSA0mrxW5qYD0SarZWtYQ");
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].accessToken = token;
            map.current = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Map({
                container: mapContainer.current,
                style: "mapbox://styles/mapbox/light-v11",
                center: [
                    1.2549,
                    6.1659
                ],
                zoom: 17,
                pitch: 0,
                bearing: 0,
                attributionControl: false
            });
            map.current.addControl(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].NavigationControl(), "top-right");
            map.current.addControl(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].GeolocateControl({
                positionOptions: {
                    enableHighAccuracy: true
                },
                trackUserLocation: true
            }), "top-right");
            map.current.on("load", {
                "EnhancedAirportMap.useEffect": ()=>{
                    setMapLoaded(true);
                }
            }["EnhancedAirportMap.useEffect"]);
            return ({
                "EnhancedAirportMap.useEffect": ()=>{
                    if (map.current) {
                        map.current.remove();
                        map.current = null;
                    }
                }
            })["EnhancedAirportMap.useEffect"];
        }
    }["EnhancedAirportMap.useEffect"], []);
    // Add enhanced markers
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedAirportMap.useEffect": ()=>{
            if (!map.current || !mapLoaded) return;
            Object.values(markers.current).forEach({
                "EnhancedAirportMap.useEffect": (marker)=>marker.remove()
            }["EnhancedAirportMap.useEffect"]);
            markers.current = {};
            const floorLocations = locations.filter({
                "EnhancedAirportMap.useEffect.floorLocations": (loc)=>loc.floor === currentFloor
            }["EnhancedAirportMap.useEffect.floorLocations"]);
            floorLocations.forEach({
                "EnhancedAirportMap.useEffect": (location)=>{
                    const color = locationColors[location.type] || "#757575";
                    const isSelected = selectedLocation === location.id;
                    // Create custom marker element
                    const el = document.createElement("div");
                    el.className = "custom-marker";
                    el.style.width = isSelected ? "48px" : "40px";
                    el.style.height = isSelected ? "48px" : "40px";
                    el.style.cursor = "pointer";
                    el.style.borderRadius = "50%";
                    el.style.backgroundColor = color;
                    el.style.border = `3px solid ${isSelected ? "#fff" : "rgba(255,255,255,0.9)"}`;
                    el.style.boxShadow = isSelected ? "0 4px 12px rgba(0,0,0,0.3)" : "0 2px 8px rgba(0,0,0,0.2)";
                    el.style.display = "flex";
                    el.style.alignItems = "center";
                    el.style.justifyContent = "center";
                    el.style.transition = "all 0.2s ease";
                    el.style.color = "#fff";
                    el.style.fontSize = isSelected ? "20px" : "16px";
                    el.style.fontWeight = "bold";
                    el.innerHTML = getLocationInitial(location.type);
                    el.addEventListener("mouseenter", {
                        "EnhancedAirportMap.useEffect": ()=>{
                            el.style.transform = "scale(1.15)";
                            el.style.zIndex = "1000";
                        }
                    }["EnhancedAirportMap.useEffect"]);
                    el.addEventListener("mouseleave", {
                        "EnhancedAirportMap.useEffect": ()=>{
                            el.style.transform = "scale(1)";
                            el.style.zIndex = "1";
                        }
                    }["EnhancedAirportMap.useEffect"]);
                    const popup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Popup({
                        offset: 25,
                        closeButton: false,
                        maxWidth: "300px"
                    }).setHTML(`
        <div style="padding: 12px;">
          <div style="display: flex; align-items: center; margin-bottom: 8px;">
            <div style="width: 32px; height: 32px; border-radius: 50%; background-color: ${color}; display: flex; align-items: center; justify-center; color: white; font-weight: bold; margin-right: 12px;">
              ${getLocationInitial(location.type)}
            </div>
            <div>
              <h3 style="font-weight: 600; font-size: 16px; margin: 0; color: #1f2937;">${location.name}</h3>
              <p style="font-size: 12px; color: #6b7280; margin: 0;">${getLocationTypeLabel(location.type)}</p>
            </div>
          </div>
          ${location.description ? `<p style="font-size: 14px; color: #4b5563; margin: 0;">${location.description}</p>` : ""}
          ${location.status ? `<div style="margin-top: 8px; padding: 4px 8px; background-color: ${getStatusColor(location.status)}20; color: ${getStatusColor(location.status)}; border-radius: 4px; font-size: 12px; display: inline-block; font-weight: 500;">${getStatusLabel(location.status)}</div>` : ""}
        </div>
      `);
                    const marker = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Marker(el).setLngLat(location.coordinates).setPopup(popup).addTo(map.current);
                    el.addEventListener("click", {
                        "EnhancedAirportMap.useEffect": ()=>{
                            if (onLocationSelect) {
                                onLocationSelect(location.id);
                            }
                        }
                    }["EnhancedAirportMap.useEffect"]);
                    markers.current[location.id] = marker;
                }
            }["EnhancedAirportMap.useEffect"]);
        }
    }["EnhancedAirportMap.useEffect"], [
        locations,
        mapLoaded,
        currentFloor,
        selectedLocation,
        onLocationSelect
    ]);
    // Draw route
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedAirportMap.useEffect": ()=>{
            if (!map.current || !mapLoaded || !showRoute) return;
            const routeId = "route";
            if (map.current.getSource(routeId)) {
                map.current.removeLayer(routeId);
                map.current.removeSource(routeId);
            }
            map.current.addSource(routeId, {
                type: "geojson",
                data: {
                    type: "Feature",
                    properties: {},
                    geometry: {
                        type: "LineString",
                        coordinates: showRoute
                    }
                }
            });
            map.current.addLayer({
                id: routeId,
                type: "line",
                source: routeId,
                layout: {
                    "line-join": "round",
                    "line-cap": "round"
                },
                paint: {
                    "line-color": "#1976d2",
                    "line-width": 5,
                    "line-opacity": 0.8
                }
            });
            const bounds = showRoute.reduce({
                "EnhancedAirportMap.useEffect.bounds": (bounds, coord)=>bounds.extend(coord)
            }["EnhancedAirportMap.useEffect.bounds"], new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].LngLatBounds(showRoute[0], showRoute[0]));
            map.current.fitBounds(bounds, {
                padding: 80
            });
            return ({
                "EnhancedAirportMap.useEffect": ()=>{
                    if (map.current && map.current.getSource(routeId)) {
                        map.current.removeLayer(routeId);
                        map.current.removeSource(routeId);
                    }
                }
            })["EnhancedAirportMap.useEffect"];
        }
    }["EnhancedAirportMap.useEffect"], [
        showRoute,
        mapLoaded
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: mapContainer,
        className: "w-full h-full rounded-lg"
    }, void 0, false, {
        fileName: "[project]/components/map/EnhancedAirportMap.tsx",
        lineNumber: 229,
        columnNumber: 10
    }, this);
}
_s(EnhancedAirportMap, "+MSU2QggOeQC3qAg8KxJ2m7PJ18=");
_c = EnhancedAirportMap;
function getLocationInitial(type) {
    const initials = {
        gate: "G",
        checkin: "C",
        security: "S",
        customs: "D",
        toilet: "T",
        restaurant: "R",
        shop: "B",
        information: "i",
        exit: "E",
        entrance: "E",
        lounge: "L",
        baggage: "B",
        parking: "P",
        medical: "+",
        prayer: "P",
        smoking: "S",
        atm: "$",
        wifi: "W",
        charging: "⚡"
    };
    return initials[type] || "?";
}
function getLocationTypeLabel(type) {
    const labels = {
        gate: "Porte d'embarquement",
        checkin: "Enregistrement",
        security: "Sécurité",
        customs: "Douane",
        toilet: "Toilettes",
        restaurant: "Restauration",
        shop: "Boutique",
        information: "Information",
        exit: "Sortie",
        entrance: "Entrée",
        lounge: "Salon",
        baggage: "Bagages",
        parking: "Parking",
        medical: "Médical",
        prayer: "Salle de prière",
        smoking: "Fumoir",
        atm: "Distributeur",
        wifi: "WiFi",
        charging: "Recharge"
    };
    return labels[type] || type;
}
function getStatusColor(status) {
    const colors = {
        open: "#388e3c",
        closed: "#d32f2f",
        busy: "#f57c00"
    };
    return colors[status] || "#757575";
}
function getStatusLabel(status) {
    const labels = {
        open: "Ouvert",
        closed: "Fermé",
        busy: "Affluence"
    };
    return labels[status] || status;
}
var _c;
__turbopack_context__.k.register(_c, "EnhancedAirportMap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/utils/navigation.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateDistance",
    ()=>calculateDistance,
    "filterLocationsByType",
    ()=>filterLocationsByType,
    "findNearestLocation",
    ()=>findNearestLocation,
    "findRoute",
    ()=>findRoute
]);
function calculateDistance(point1, point2) {
    const [x1, y1] = point1;
    const [x2, y2] = point2;
    // For indoor coordinates, use simple Euclidean distance
    const dx = x2 - x1;
    const dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy) * 100000; // Convert to approximate meters
}
function findRoute(start, end, locations) {
    // Simple straight line route for MVP
    // In production, implement A* with actual walkable paths
    const distance = calculateDistance(start.coordinates, end.coordinates);
    const duration = Math.ceil(distance / 70); // Average walking speed ~70m/min
    const steps = generateRouteSteps(start, end, distance);
    return {
        id: `${start.id}-to-${end.id}`,
        start: start.id,
        end: end.id,
        distance,
        duration,
        floor: start.floor,
        accessible: true,
        path: [
            start.coordinates,
            end.coordinates
        ],
        instructions: steps
    };
}
/**
 * Generate turn-by-turn instructions
 */ function generateRouteSteps(start, end, distance) {
    const steps = [];
    // Start instruction
    steps.push({
        instruction: `Départ de ${start.name}`,
        distance: 0,
        icon: "start"
    });
    // Floor change if needed
    if (start.floor !== end.floor) {
        steps.push({
            instruction: `Prendre ${end.floor > start.floor ? "l'escalier montant" : "l'escalier descendant"} vers ${end.floor === 0 ? "le rez-de-chaussée" : `l'étage ${end.floor}`}`,
            distance: distance / 2,
            icon: "stairs",
            floor: end.floor
        });
    }
    // Main direction
    const direction = getDirection(start.coordinates, end.coordinates);
    steps.push({
        instruction: `Continuer ${direction} vers ${end.name}`,
        distance: distance * 0.8,
        icon: "arrow-right"
    });
    // Arrival
    steps.push({
        instruction: `Arrivée à ${end.name}`,
        distance: distance,
        icon: "check"
    });
    return steps;
}
/**
 * Get cardinal direction between two points
 */ function getDirection(from, to) {
    const [x1, y1] = from;
    const [x2, y2] = to;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    if (angle >= -45 && angle < 45) return "vers l'est";
    if (angle >= 45 && angle < 135) return "vers le nord";
    if (angle >= 135 || angle < -135) return "vers l'ouest";
    return "vers le sud";
}
function filterLocationsByType(locations, type) {
    return locations.filter((loc)=>loc.type === type);
}
function findNearestLocation(currentPosition, locations, type) {
    let filteredLocations = locations;
    if (type) {
        filteredLocations = filterLocationsByType(locations, type);
    }
    if (filteredLocations.length === 0) return null;
    let nearest = filteredLocations[0];
    let minDistance = calculateDistance(currentPosition, nearest.coordinates);
    for (const location of filteredLocations){
        const distance = calculateDistance(currentPosition, location.coordinates);
        if (distance < minDistance) {
            minDistance = distance;
            nearest = location;
        }
    }
    return nearest;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/data/airport-data.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"locations":[{"id":"entrance-main","name":"Entrée Principale","type":"entrance","floor":0,"coordinates":[1.254516,6.165917],"description":"Entrée principale de l'aéroport","status":"open"},{"id":"checkin-a","name":"Enregistrement Zone A","type":"checkin","floor":0,"coordinates":[1.254616,6.165917],"description":"Comptoirs d'enregistrement 1-15","status":"open","accessibleTo":["economy","business","premium"]},{"id":"checkin-b","name":"Enregistrement Business","type":"checkin","floor":0,"coordinates":[1.254716,6.165917],"description":"Comptoirs réservés Business/Premium","status":"open","accessibleTo":["business","premium"]},{"id":"security-1","name":"Contrôle de Sécurité 1","type":"security","floor":0,"coordinates":[1.254816,6.165917],"description":"Point de contrôle principal","status":"busy"},{"id":"gate-1","name":"Porte d'Embarquement 1","type":"gate","floor":1,"coordinates":[1.254916,6.165917],"description":"Vols internationaux","status":"open"},{"id":"gate-2","name":"Porte d'Embarquement 2","type":"gate","floor":1,"coordinates":[1.255016,6.165917],"description":"Vols internationaux","status":"open"},{"id":"gate-3","name":"Porte d'Embarquement 3","type":"gate","floor":1,"coordinates":[1.255116,6.165917],"description":"Vols régionaux","status":"open"},{"id":"toilet-1","name":"Toilettes Zone Publique","type":"toilet","floor":0,"coordinates":[1.254556,6.165917],"description":"Toilettes accessibles PMR","status":"open"},{"id":"toilet-2","name":"Toilettes Zone Embarquement","type":"toilet","floor":1,"coordinates":[1.254956,6.165917],"description":"Toilettes accessibles PMR","status":"open"},{"id":"restaurant-1","name":"Café de l'Aéroport","type":"restaurant","floor":0,"coordinates":[1.254656,6.165917],"description":"Café, snacks et restauration rapide","status":"open"},{"id":"shop-1","name":"Duty Free","type":"shop","floor":1,"coordinates":[1.254856,6.165917],"description":"Boutique hors taxes","status":"open"},{"id":"info-1","name":"Information","type":"information","floor":0,"coordinates":[1.254566,6.165917],"description":"Desk d'information et assistance","status":"open"},{"id":"lounge-1","name":"Salon Business","type":"lounge","floor":1,"coordinates":[1.254756,6.165917],"description":"Salon réservé Business/Premium","status":"open","accessibleTo":["business","premium"]},{"id":"baggage-1","name":"Retrait Bagages","type":"baggage","floor":0,"coordinates":[1.255216,6.165917],"description":"Tapis de récupération bagages","status":"open"},{"id":"medical-1","name":"Infirmerie","type":"medical","floor":0,"coordinates":[1.254586,6.165917],"description":"Assistance médicale d'urgence","status":"open"},{"id":"prayer-1","name":"Salle de Prière","type":"prayer","floor":1,"coordinates":[1.255056,6.165917],"description":"Espace de recueillement","status":"open"}],"services":[{"id":"service-assistance","name":"Assistance Passagers","category":"assistance","description":"Aide pour passagers à mobilité réduite, personnes âgées, accompagnement","location":"info-1","hours":"24/7","contact":"+228 22 23 44 55","icon":"accessibility"},{"id":"service-medical","name":"Assistance Médicale","category":"medical","description":"Soins d'urgence, premiers secours","location":"medical-1","hours":"24/7","contact":"+228 22 23 44 56","icon":"cross"},{"id":"service-lost","name":"Objets Trouvés","category":"lost_found","description":"Déclaration et récupération d'objets perdus","location":"info-1","hours":"6h - 23h","contact":"+228 22 23 44 57","icon":"briefcase"},{"id":"service-info","name":"Information Vols","category":"information","description":"Informations sur les vols, horaires, portes","location":"info-1","hours":"24/7","contact":"+228 22 23 44 58","icon":"info"},{"id":"service-customs","name":"Douane","category":"customs","description":"Déclarations douanières et contrôles","location":"customs-1","hours":"Selon horaires vols","contact":"+228 22 23 44 59","icon":"shield"}],"floors":[{"level":0,"name":"Rez-de-chaussée - Arrivées & Départs","bounds":[[1.2545,6.1658],[1.2553,6.1661]]},{"level":1,"name":"Étage 1 - Zone d'Embarquement","bounds":[[1.2545,6.1658],[1.2553,6.1661]]}]});}),
"[project]/app/navigation/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NavigationPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$map$2f$EnhancedAirportMap$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/map/EnhancedAirportMap.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils/navigation.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$airport$2d$data$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/lib/data/airport-data.json (json)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function NavigationPage() {
    _s();
    const [locations, setLocations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [floors, setFloors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentFloor, setCurrentFloor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [startLocation, setStartLocation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [endLocation, setEndLocation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [route, setRoute] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [routeSteps, setRouteSteps] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [totalDistance, setTotalDistance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [totalDuration, setTotalDuration] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavigationPage.useEffect": ()=>{
            setLocations(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$airport$2d$data$2e$json__$28$json$29$__["default"].locations);
            setFloors(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2f$airport$2d$data$2e$json__$28$json$29$__["default"].floors);
        }
    }["NavigationPage.useEffect"], []);
    const handleCalculateRoute = ()=>{
        if (!startLocation || !endLocation) {
            return;
        }
        const start = locations.find((loc)=>loc.id === startLocation);
        const end = locations.find((loc)=>loc.id === endLocation);
        if (!start || !end) return;
        const calculatedRoute = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2f$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findRoute"])(start, end, locations);
        if (calculatedRoute) {
            setRoute(calculatedRoute.path);
            setRouteSteps(calculatedRoute.instructions);
            setTotalDistance(calculatedRoute.distance);
            setTotalDuration(calculatedRoute.duration);
            setCurrentFloor(start.floor);
        }
    };
    const groupedLocations = locations.reduce((acc, loc)=>{
        const type = loc.type;
        if (!acc[type]) {
            acc[type] = [];
        }
        acc[type].push(loc);
        return acc;
    }, {});
    const locationTypeLabels = {
        entrance: "Entrées",
        gate: "Portes d'embarquement",
        checkin: "Enregistrement",
        security: "Sécurité",
        toilet: "Toilettes",
        restaurant: "Restauration",
        shop: "Boutiques",
        information: "Information",
        lounge: "Salons",
        baggage: "Bagages",
        medical: "Services médicaux"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "h-[calc(100vh-64px)] flex flex-col md:flex-row bg-gray-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full md:w-96 bg-white border-r border-gray-200 flex flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-6 border-b border-gray-200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-2xl font-normal text-gray-900 mb-2",
                                children: "Navigation"
                            }, void 0, false, {
                                fileName: "[project]/app/navigation/page.tsx",
                                lineNumber: 75,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-600",
                                children: "Calculez votre itinéraire dans l'aéroport"
                            }, void 0, false, {
                                fileName: "[project]/app/navigation/page.tsx",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/navigation/page.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-y-auto p-6 space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700 mb-2",
                                        children: "Point de départ"
                                    }, void 0, false, {
                                        fileName: "[project]/app/navigation/page.tsx",
                                        lineNumber: 84,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: startLocation,
                                        onChange: (e)=>setStartLocation(e.target.value),
                                        className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "Sélectionner..."
                                            }, void 0, false, {
                                                fileName: "[project]/app/navigation/page.tsx",
                                                lineNumber: 92,
                                                columnNumber: 15
                                            }, this),
                                            Object.entries(groupedLocations).map(([type, locs])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("optgroup", {
                                                    label: locationTypeLabels[type] || type,
                                                    children: locs.map((loc)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: loc.id,
                                                            children: loc.name
                                                        }, loc.id, false, {
                                                            fileName: "[project]/app/navigation/page.tsx",
                                                            lineNumber: 96,
                                                            columnNumber: 21
                                                        }, this))
                                                }, type, false, {
                                                    fileName: "[project]/app/navigation/page.tsx",
                                                    lineNumber: 94,
                                                    columnNumber: 17
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/navigation/page.tsx",
                                        lineNumber: 87,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/navigation/page.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-sm font-medium text-gray-700 mb-2",
                                        children: "Destination"
                                    }, void 0, false, {
                                        fileName: "[project]/app/navigation/page.tsx",
                                        lineNumber: 107,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: endLocation,
                                        onChange: (e)=>setEndLocation(e.target.value),
                                        className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "Sélectionner..."
                                            }, void 0, false, {
                                                fileName: "[project]/app/navigation/page.tsx",
                                                lineNumber: 115,
                                                columnNumber: 15
                                            }, this),
                                            Object.entries(groupedLocations).map(([type, locs])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("optgroup", {
                                                    label: locationTypeLabels[type] || type,
                                                    children: locs.map((loc)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: loc.id,
                                                            children: loc.name
                                                        }, loc.id, false, {
                                                            fileName: "[project]/app/navigation/page.tsx",
                                                            lineNumber: 119,
                                                            columnNumber: 21
                                                        }, this))
                                                }, type, false, {
                                                    fileName: "[project]/app/navigation/page.tsx",
                                                    lineNumber: 117,
                                                    columnNumber: 17
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/navigation/page.tsx",
                                        lineNumber: 110,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/navigation/page.tsx",
                                lineNumber: 106,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleCalculateRoute,
                                disabled: !startLocation || !endLocation,
                                className: "w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed shadow-sm",
                                children: "Calculer l'itinéraire"
                            }, void 0, false, {
                                fileName: "[project]/app/navigation/page.tsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, this),
                            route && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center space-x-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"], {
                                                        className: "w-5 h-5 text-blue-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/navigation/page.tsx",
                                                        lineNumber: 141,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-medium text-blue-900",
                                                        children: [
                                                            totalDistance.toFixed(0),
                                                            "m"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/navigation/page.tsx",
                                                        lineNumber: 142,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/navigation/page.tsx",
                                                lineNumber: 140,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center space-x-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                        className: "w-5 h-5 text-blue-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/navigation/page.tsx",
                                                        lineNumber: 147,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-medium text-blue-900",
                                                        children: [
                                                            "~",
                                                            totalDuration,
                                                            " min"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/navigation/page.tsx",
                                                        lineNumber: 148,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/navigation/page.tsx",
                                                lineNumber: 146,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/navigation/page.tsx",
                                        lineNumber: 139,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: routeSteps.map((step, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start space-x-3 text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 text-xs font-medium",
                                                        children: index + 1
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/navigation/page.tsx",
                                                        lineNumber: 160,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-900 font-medium",
                                                                children: step.instruction
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/navigation/page.tsx",
                                                                lineNumber: 164,
                                                                columnNumber: 23
                                                            }, this),
                                                            step.distance > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-600 text-xs mt-1",
                                                                children: [
                                                                    step.distance.toFixed(0),
                                                                    "m"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/navigation/page.tsx",
                                                                lineNumber: 166,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/navigation/page.tsx",
                                                        lineNumber: 163,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, index, true, {
                                                fileName: "[project]/app/navigation/page.tsx",
                                                lineNumber: 156,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/navigation/page.tsx",
                                        lineNumber: 154,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/navigation/page.tsx",
                                lineNumber: 138,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/navigation/page.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/navigation/page.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 relative",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$map$2f$EnhancedAirportMap$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        locations: locations,
                        selectedLocation: endLocation,
                        showRoute: route,
                        currentFloor: currentFloor
                    }, void 0, false, {
                        fileName: "[project]/app/navigation/page.tsx",
                        lineNumber: 181,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-4 left-4 bg-white rounded-lg shadow-lg overflow-hidden",
                        children: floors.map((floor)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setCurrentFloor(floor.level),
                                className: `block w-full px-6 py-4 text-left border-b last:border-b-0 transition-colors ${currentFloor === floor.level ? "bg-blue-600 text-white" : "bg-white text-gray-700 hover:bg-gray-50"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "font-semibold",
                                        children: floor.level === 0 ? "RDC" : `Étage ${floor.level}`
                                    }, void 0, false, {
                                        fileName: "[project]/app/navigation/page.tsx",
                                        lineNumber: 200,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `text-xs mt-1 ${currentFloor === floor.level ? "text-blue-100" : "text-gray-500"}`,
                                        children: floor.name.split(" - ")[1] || floor.name
                                    }, void 0, false, {
                                        fileName: "[project]/app/navigation/page.tsx",
                                        lineNumber: 203,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, floor.level, true, {
                                fileName: "[project]/app/navigation/page.tsx",
                                lineNumber: 191,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/navigation/page.tsx",
                        lineNumber: 189,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/navigation/page.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/navigation/page.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_s(NavigationPage, "cKOX3fePJLPX7m6Oc0WYftieP3Q=");
_c = NavigationPage;
var _c;
__turbopack_context__.k.register(_c, "NavigationPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_f3b6f0e8._.js.map