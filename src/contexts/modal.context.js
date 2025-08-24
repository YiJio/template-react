// packages
import React, { createContext, useContext, useEffect, useState } from 'react';

const ModalContext = createContext(undefined);

export function useModal() {
	const context = useContext(ModalContext);
	if (context === undefined || context === null) {
		throw new Error('useModal must be used within a ModalProvider');
	}
	return context;
}

export const ModalProvider = ({ children }) => {
	const [isOpen, setIsOpen] = useState(false);
	const [modalContent, setModalContent] = useState(null);

	const openModal = (content) => {
		setModalContent(content);
		setIsOpen(true);
	}

	const closeModal = () => {
		setModalContent(null);
		setIsOpen(false);
	}

	const modalProps = { isOpen, onClose: closeModal, children: modalContent };

	return (
		<ModalContext.Provider value={{ openModal, closeModal, modalProps }}>
			{children}
			<ModalPortal />
		</ModalContext.Provider>
	);

}

const ModalPortal = () => {
	const { modalProps } = useModal();
	//const modalRef = useRef(null);

	useEffect(() => {
		const handleOutsideClick = (e) => {
			/*if (modalRef.current && !modalRef.current.contains(e.target)) {
				modalProps.onClose();
			}*/
		}
		if(modalProps.isOpen) document.addEventListener('mousedown', handleOutsideClick);
		return () => { document.removeEventListener('mousedown', handleOutsideClick); }
	}, [modalProps.isOpen]);

	if (!modalProps.isOpen || !modalProps.children) return null;

	return (
		<dialog>
			<div /*ref={modalRef}*/>
				{modalProps.children}
			</div>
		</dialog>
	);
}