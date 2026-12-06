import { createContext, useContext, useState } from 'react';
import StartProject from '../components/StartProject/StartProject';

const Ctx = createContext(null);

export function useStartProject() {
  return useContext(Ctx);
}

export function StartProjectProvider({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <Ctx.Provider value={{ openModal: () => setOpen(true) }}>
      {children}
      <StartProject open={open} onClose={() => setOpen(false)} />
    </Ctx.Provider>
  );
}
