use std::sync::{Arc, Mutex};
use crate::models::Inquiry;

#[derive(Clone, Default)]
pub struct AppState {
    pub inquiries: Arc<Mutex<Vec<Inquiry>>>,
}
