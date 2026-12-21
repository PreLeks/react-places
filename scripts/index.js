import {initialCards, validationConfig} from './constants.js'
import FormValidator from './FormValidator.js'
import Card from './Card.js'

const profileOpenButton = document.querySelector('.profile__editBtn_popup')
const cardOpenButton = document.querySelector('.profile__addBtn_popup')

const popupProfile = document.querySelector('.popup_type_edit')
const popupCard = document.querySelector('.popup_type_add')
const popupPic = document.querySelector('.popup_type_pic')

const profileCloseButton = popupProfile.querySelector('.popup__close')
const cardCloseButton = popupCard.querySelector('.popup__close')
const picCloseButton = popupPic.querySelector('.popup__close')

const popupPicImg = popupPic.querySelector('.popup__image')
const popupPicTitle = popupPic.querySelector('.popup__image-title')

const formProfile = document.querySelector('.popup__form_type_profile')
const nameInputProfile = formProfile.querySelector('.popup__input_username')
const jobInputProfile = formProfile.querySelector('.popup__input_userjob')

const username = document.querySelector('.profile__name')
const userjob = document.querySelector('.profile__job')

const formCard = document.querySelector('.popup__form_type_card')
const nameInputCard = formCard.querySelector('.popup__input_titlecard')
const linkInputCard = formCard.querySelector('.popup__input_urlcard')

const cardsContainer = document.querySelector('.elements')

const formValidators = {}

function closePopupEscape(e) {
    if (e.key !== 'Escape') return
    const popupOpened = document.querySelector('.popup_opened')
    if (popupOpened) closePopup(popupOpened)
}

function closePopupOverlay(e) {
    if (e.target === e.currentTarget) {
        closePopup(e.currentTarget)
    }
}

function openPopup(namePopup) {
    namePopup.classList.add('popup_opened')
    document.addEventListener('keydown', closePopupEscape)
    namePopup.addEventListener('mousedown', closePopupOverlay)
}

function closePopup(namePopup) {
    namePopup.classList.remove('popup_opened')
    document.removeEventListener('keydown', closePopupEscape)
    namePopup.removeEventListener('mousedown', closePopupOverlay)
    if (namePopup === popupPic) {
        popupPicImg.src = ''
        popupPicImg.alt = ''
    }
}

function openProfileInfo() {
    nameInputProfile.value = username.textContent
    jobInputProfile.value = userjob.textContent
    formValidators[formProfile.name].resetValidation()
    openPopup(popupProfile)
}

function formProfileHandler(e) {
    e.preventDefault()
    username.textContent = nameInputProfile.value
    userjob.textContent = jobInputProfile.value
    closePopup(popupProfile)
}

function openPopupPic({link, name}) {
    popupPicImg.src = link
    popupPicImg.alt = name
    popupPicTitle.textContent = name
    openPopup(popupPic)
}

function formCardHandler(e) {
    e.preventDefault()
    renderCard({
        link: linkInputCard.value,
        name: nameInputCard.value
    })
    formCard.reset()
    formValidators[formCard.name].resetValidation()
    closePopup(popupCard)
}

initialCards.forEach(renderCard)

Array.from(document.forms).forEach((formElement) => {
    formValidators[formElement.name] = new FormValidator(validationConfig, formElement)
    formValidators[formElement.name].enableValidation()
})

function createCard({link, name}) {
    const card = new Card({link, name}, openPopupPic, '.template')
    return card.getCard()
}

function renderCard(cardData) {
    cardsContainer.prepend(createCard(cardData))
}

profileOpenButton.addEventListener('click', openProfileInfo)
cardOpenButton.addEventListener('click', () => {
    formValidators[formCard.name].resetValidation()
    openPopup(popupCard)
})
profileCloseButton.addEventListener('click', () => {
    closePopup(popupProfile)
})
cardCloseButton.addEventListener('click', () => {
    closePopup(popupCard)
})
picCloseButton.addEventListener('click', () => {
    closePopup(popupPic)
})
formProfile.addEventListener('submit', formProfileHandler)
formCard.addEventListener('submit', formCardHandler)