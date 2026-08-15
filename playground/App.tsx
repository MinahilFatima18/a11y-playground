import { useRef, useState } from "react";
import Modal from "../playground/Modal";
import Tabs from "../playground/Tabs";
import Disclosure from "../playground/Disclosure";

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Accessible Component Playground</h1>

      <section>
        <h2>Modal</h2>
        <button ref={triggerRef} onClick={() => setModalOpen(true)}>
          Open Modal
        </button>
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          titleId="modal-title"
          title="Example Modal"
          triggerRef={triggerRef}
        >
          <p>Tab and Shift+Tab should stay trapped in here. Escape closes.</p>
          <input placeholder="Try tabbing to me" />
        </Modal>
      </section>

      <section>
        <h2>Tabs</h2>
        <Tabs
          tabs={[
            { id: "one", label: "Tab One", content: <p>Content one</p> },
            { id: "two", label: "Tab Two", content: <p>Content two</p> },
            { id: "three", label: "Tab Three", content: <p>Content three</p> },
          ]}
        />
      </section>

      <section>
        <h2>Disclosure</h2>
        <Disclosure summary="Click to expand">
          <p>Hidden content revealed on toggle.</p>
        </Disclosure>
      </section>
    </div>
  );
}

export default App;