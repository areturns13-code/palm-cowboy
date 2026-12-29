use axum::{extract::State, http::StatusCode, Json};
use crate::{models::Inquiry, state::AppState};

pub async fn create_inquiry(
    State(state): State<AppState>,
    Json(payload): Json<Inquiry>,
) -> (StatusCode, Json<serde_json::Value>) {
    let mut list = state.inquiries.lock().unwrap();
    list.push(payload.clone());
    (
        StatusCode::CREATED,
        Json(serde_json::json!({ "status": "received", "name": payload.name })),
    )
}
