use axum::{
    extract::State,
    http::StatusCode,
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::sync::{Arc, Mutex};
use tower_http::cors::CorsLayer;

#[derive(Clone, Serialize)]
struct Truck {
    id: &'static str,
    name: &'static str,
    category: &'static str,
    summary: &'static str,
}

#[derive(Clone, Deserialize, Serialize)]
struct Inquiry {
    name: String,
    email: String,
    message: String,
}

#[derive(Clone, Default)]
struct AppState {
    inquiries: Arc<Mutex<Vec<Inquiry>>>,
}

async fn health() -> &'static str {
    "ok"
}

async fn list_trucks() -> Json<Vec<Truck>> {
    Json(vec![
        Truck {
            id: "f150-raptor",
            name: "Ford F-150 & Raptor",
            category: "Light-Duty Icon",
            summary: "EcoBoost and V8 powertrains, leveled stances, all-terrain tires, and bed-rack setups.",
        },
        Truck {
            id: "super-duty",
            name: "F-250 & F-350 Super Duty",
            category: "Heavy Hauler",
            summary: "Power Stroke diesel torque built for horse trailers, equipment, and fifth-wheel loads.",
        },
        Truck {
            id: "custom-classic",
            name: "Custom & Classic Trucks",
            category: "All Makes Welcome",
            summary: "Lift kits, wheels & tires, saddle-inspired leather interiors, and ranch outfitting.",
        },
    ])
}

async fn create_inquiry(
    State(state): State<AppState>,
    Json(payload): Json<Inquiry>,
) -> (StatusCode, Json<serde_json::Value>) {
    let mut list = state.inquiries.lock().unwrap();
    list.push(payload.clone());
    (
        StatusCode::CREATED,
        Json(serde_json::json!({
            "status": "received",
            "name": payload.name
        })),
    )
}

#[tokio::main]
async fn main() {
    let state = AppState::default();
    let app = Router::new()
        .route("/api/health", get(health))
        .route("/api/trucks", get(list_trucks))
        .route("/api/inquiries", post(create_inquiry))
        .layer(CorsLayer::permissive())
        .with_state(state);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:8080").await.unwrap();
    println!("Palm Cowboy Rust API listening on http://0.0.0.0:8080");
    axum::serve(listener, app).await.unwrap();
}
