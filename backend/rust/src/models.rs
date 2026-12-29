use serde::{Deserialize, Serialize};

#[derive(Clone, Serialize)]
pub struct Truck {
    pub id: &'static str,
    pub name: &'static str,
    pub category: &'static str,
    pub summary: &'static str,
}

#[derive(Clone, Deserialize, Serialize)]
pub struct Inquiry {
    pub name: String,
    pub email: String,
    pub message: String,
}
