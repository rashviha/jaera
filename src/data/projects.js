// SAMPLE entries: replace with the real catalogue, then set IS_SAMPLE=false
export const IS_SAMPLE = true
export const PROJECTS = [
 ['expense','Campus Expense Tracker','Web','Track and split student spending.','React,Node.js,MongoDB','Beginner','Expense logging,Monthly charts,Budget alerts'],
 ['crop','Crop Yield Predictor','AI & ML','Estimate yield from soil and weather data.','Python,scikit-learn,Flask','Intermediate','Data cleaning,Regression model,Prediction form'],
 ['attend','Smart Attendance App','IoT','RFID attendance with a live dashboard.','ESP32,RFID,Firebase','Advanced','Card scanning,Live records,CSV export'],
 ['landslide','Landslide Deformation Monitoring','AI & ML','Analyze terrain movement data and visualize deformation trends.','Python,GIS,scikit-learn','Advanced','Deformation trend analysis,Movement visualization,Risk indicators']
].map(([id,title,cat,desc,tech,level,features])=>({id,title,cat,desc,level,tech:tech.split(','),features:features.split(',')}))
