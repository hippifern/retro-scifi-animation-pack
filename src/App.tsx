import { motion } from "motion/react";
import "./App.css";
function App() {
  return (
    <div style={{ display: "flex" }}>
      <motion.div className="button">
        <motion.div className="button-outer-container">
          <motion.div className="button-inner-container">
            <button className="button-core">Primary Button</button>
          </motion.div>
        </motion.div>
      </motion.div>
      <motion.div className="warning-button">
        <motion.div className="warning-button-outer-container">
          <motion.div className="warning-button-inner-container">
            <button className="warning-button-core">Warning Button</button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default App;
