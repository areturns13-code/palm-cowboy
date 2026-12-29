use axum::Json;
use crate::models::Truck;

pub async fn list_trucks() -> Json<Vec<Truck>> {
    Json(vec![
        Truck {
            id: "f150-raptor",
            name: "Ford F-150 & Raptor",
            category: "Light-Duty Icon",
            summary: "EcoBoost and V8 powertrains, leveled stances, and all-terrain tires.",
        },
        Truck {
            id: "super-duty",
            name: "F-250 & F-350 Super Duty",
            category: "Heavy Hauler",
            summary: "Power Stroke diesel torque built for trailers and heavy loads.",
        },
    ])
}
