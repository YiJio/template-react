/* eslint-disable react-refresh/only-export-components */
// packages
import { createContext, useContext, useEffect, useRef, useState } from 'react';

const ModalContext = createContext(undefined);

export function useModal() {
	const context = useContext(ModalContext);
	if (context === undefined || context === null) {
		throw new Error('useModal must be used within a ModalProvider');
	}
	return context;
}

export const ModalProvider = ({ children }) => {
	const [modalContent, setModalContent] = useState(null);

	const openModal = (content) => setModalContent(content);
	const closeModal = () => setModalContent(null);

	return (
		<ModalContext.Provider value={{ openModal, closeModal }}>
			{children}
			{modalContent && <Modal onClose={closeModal}>{modalContent}</Modal>}
		</ModalContext.Provider>
	);
}

// the native <dialog> handles focus and the Escape key
const Modal = ({ children, onClose }) => {
	const ref = useRef(null);

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog.open) dialog.showModal();
	}, []);

	return (
		<dialog ref={ref} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
			<div>{children}</div>
		</dialog>
	);
}
