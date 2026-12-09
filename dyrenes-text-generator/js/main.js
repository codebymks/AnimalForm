'use strict';

const TRI = [['YES', 'Yes'], ['NO', 'No'], ['UNKNOWN', 'Ignore']];

const SPECIES = [['DOG', 'Dog'], ['CAT', 'Cat'], ['RABBIT', 'Rabbit'], ['BIRD', 'Bird'], ['OTHER', 'Other']];

const BREEDS = {
    DOG: ['Yorkshire terrier', 'Labrador retriever', 'Golden retriever', 'German shepherd', 'Border collie', 'Chihuahua',
        'Dachshund', 'Jack Russell terrier', 'Beagle', 'Poodle', 'French bulldog', 'Staffordshire bull terrier', 'Husky', 'Mixed breed'],
    CAT: ['Domestic shorthair', 'Maine Coon', 'Norwegian Forest cat', 'Persian', 'Ragdoll', 'Siamese', 'Bengal', 'British Shorthair'],
    RABBIT: ['Lop', 'Lionhead', 'Dutch', 'Rex', 'Angora'],
    BIRD: ['Budgerigar', 'Cockatiel', 'Canary', 'Zebra finch', 'Lovebird'],
    OTHER: []
};

const HEALTH = [
    ['vaccinated', 'Vaccinated'], ['chipped', 'Microchipped'], ['idRegistered', 'ID-registered'],
    ['neutered', 'Spayed / neutered'], ['vetChecked', 'Checked by a vet'], ['dewormed', 'Wormed / flea-treated']
];
const HEALTH_WITH_TEXT = [
    ['medication', 'Regular medication', 'medicationText', 'Which medication?'],
    ['illness', 'Known illness or disability', 'illnessText', 'Which illness or disability?'],
    ['specialDiet', 'Special diet', 'specialDietText', 'Which diet?']
];

const BACKGROUND = [
    ['UNKNOWN', 'Ignore'], ['OWNER_ILL', 'Owner has become ill'], ['OWNER_DIED', 'Owner has died'],
    ['OWNER_NO_TIME', 'Owner no longer has time'], ['OWNER_MOVING', 'Owner is moving'], ['ALLERGY', 'Allergy in the family'],
    ['STRAY', 'Found as a stray'], ['AUTHORITY', 'Handed in by the municipality/authority'], ['OTHER', 'Other']
];

const TRAITS = [
    ['ACTIVE', 'Active'], ['CALM', 'Calm'], ['AFFECTIONATE', 'Affectionate'], ['PLAYFUL', 'Playful'], ['CURIOUS', 'Curious'],
    ['SHY', 'Shy'], ['INDEPENDENT', 'Independent'], ['SOCIAL', 'Social'], ['CHEEKY', 'Lively and cheeky'],
    ['CONFIDENT_WITH_PEOPLE', 'Confident with people'], ['WARY_OF_STRANGERS', 'Wary of strangers'], ['ENERGETIC', 'Full of energy']
];

const TRAINING = [
    ['houseTrained', 'House-trained', null], ['canBeAlone', 'Can be left home alone', null],
    ['walksOnLeash', 'Walks nicely on a lead', ['DOG']], ['okInCar', 'Comfortable in a car/transport', null],
    ['knowsCommands', 'Knows basic commands', null], ['usedToEveryday', 'Used to everyday sounds and surroundings', null],
    ['usedToHandling', 'Used to being handled/brushed', null]
];

const SPECIES_CHECKS = {
    DOG: [['needsExperiencedOwner', 'Needs an experienced dog owner'], ['shouldLiveWithDog', 'Should live with another dog'],
        ['noOtherDogs', 'Must not live with other dogs'], ['needsEnvironmentTraining', 'Needs help getting used to new environments'],
        ['preyDrive', 'Hunting instinct / strong prey drive']],
    CAT: [['indoorCat', 'Indoor cat'], ['outdoorCat', 'Outdoor cat'], ['securedGarden', 'Can go out in a secure garden'],
        ['withOtherCats', 'Can live with other cats']],
    SMALL: [['mustLiveWithSameSpecies', 'Must live with another of its species'], ['freeRoamHome', 'Can roam freely in the home']],
    BIRD: [['needsFlock', 'Needs other birds of its species'], ['freeRoamRoom', 'Can move freely around the room']]
};

const CHILDREN = [['UNKNOWN', 'Ignore'], ['NONE', 'No children'], ['OLDER', 'Older children who are used to animals'], ['ALL', 'All ages']];
const DOGS = [['UNKNOWN', 'Ignore'], ['YES', 'Yes'], ['CALM_DOG', 'Only a calm, balanced dog'], ['NO', 'No']];
const CATS = [['UNKNOWN', 'Ignore'], ['YES', 'Yes'], ['LIVED_HAPPILY', 'Has lived with a cat and was happy with it'], ['NO', 'No']];

const FAMILY_NEEDS = [
    ['HOUSE_TRAINING', 'Continued house training'], ['ALONE_TRAINING', 'Training in being left alone'],
    ['ENVIRONMENT', 'Getting used to new environments'], ['EVERYDAY', 'Basic everyday training'],
    ['ENRICHMENT', 'Daily activity and mental stimulation'], ['GROOMING', 'Coat care'], ['MEDICATION', 'Daily medication'],
    ['DIET', 'Special diet'], ['SOCIALISATION', 'More socialisation']
];

const DREAM = [
    ['DOG_EXPERIENCE', 'Experience with dogs', ['DOG']], ['CAT_EXPERIENCE', 'Experience with cats', ['CAT']],
    ['YOUNG_DOG_EXPERIENCE', 'Experience with young dogs', ['DOG']], ['TIME_AND_ENERGY', 'A family with time and energy', null],
    ['CALM_HOME', 'A calm home', null], ['GARDEN', 'A garden', null],
    ['FIRST_TIME_OK', 'Also suits first-time owners', null], ['NO_YOUNG_CHILDREN', 'No young children', null]
];

const OUTPUT_TYPES = [['ADOPTION_TEXT', 'Adoption text'], ['FACEBOOK', 'Facebook post'], ['INSTAGRAM', 'Instagram post'], ['LINKEDIN', 'LinkedIn post']];
const LENGTHS = [['SHORT', 'Short'], ['MEDIUM', 'Medium'], ['LONG', 'Long']];
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const VIDEO_TYPES = ['video/mp4', 'video/quicktime'];
const MAX_PHOTO = 10 * 1024 * 1024;
const MAX_VIDEO = 50 * 1024 * 1024;

const state = {
    media: null
};

function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, v);
    }
    for (const c of children.flat()) {
        if (c === null || c === undefined || c === false) continue;
        el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
}

let uid = 0;
const nextId = (p) => `${p}-${++uid}`;

function section(title, ...content) {
    return h('fieldset', {class: 'card section'},
        h('legend', {}, title),
        ...content);
}

function radioGroup(name, options, value, {inline = true, label = null} = {}) {
    const id = nextId('rg');
    return h('div', {class: 'field'},
        label ? h('div', {class: 'field-label', id}, label) : null,
        h('div', {class: inline ? 'choices inline' : 'choices', role: 'radiogroup', 'aria-labelledby': label ? id : null},
            options.map(([v, l]) => h('label', {class: 'choice'},
                h('input', {type: 'radio', name, value: v, checked: v === value}),
                h('span', {}, l)))));
}

function triState(name, label) {
    const id = nextId('tri');
    return h('div', {class: 'tri-row'},
        h('span', {class: 'tri-label', id}, label),
        h('div', {class: 'segmented', role: 'radiogroup', 'aria-labelledby': id},
            TRI.map(([v, l]) => h('label', {class: 'seg'},
                h('input', {type: 'radio', name, value: v, checked: v === 'UNKNOWN'}),
                h('span', {}, l)))));
}

function checkboxGroup(name, options, {multi = true} = {}) {
    return h('div', {class: 'checks'},
        options.map(([v, l, species]) => h('label', {class: 'check', 'data-species': species ? species.join(' ') : null},
            multi ? h('input', {type: 'checkbox', name, value: v, 'data-multi': true})
                  : h('input', {type: 'checkbox', name: v}),
            h('span', {}, l))));
}

function textField(name, label, {max = 80, placeholder = '', required = false, list = null, hint = null} = {}) {
    const id = nextId('tf');
    return h('div', {class: 'field'},
        h('label', {class: 'field-label', for: id}, label, required ? h('span', {class: 'req', 'aria-hidden': 'true'}, ' *') : null),
        h('input', {type: 'text', id, name, maxlength: max, placeholder, required, list, autocomplete: 'off'}),
        hint ? h('p', {class: 'hint'}, hint) : null);
}

//Form
function buildForm() {
    const form = document.getElementById('animal-form');
    form.innerHTML = '';

    form.append(section('Basic information',
        radioGroup('basics.species', SPECIES, null, {label: 'Species *'}),
        h('div', {class: 'field', 'data-species': 'OTHER'},
            textField('basics.speciesOther', 'Which species?', {max: 40})),
        h('div', {class: 'grid-2'},
            textField('basics.name', 'Name', {max: 40, required: true}),
            radioGroup('basics.sex', [['MALE', 'Male'], ['FEMALE', 'Female']], null, {label: 'Sex'})),
        h('div', {class: 'grid-2'},
            h('div', {class: 'field'},
                h('label', {class: 'field-label', for: 'age-value'}, 'Age'),
                h('div', {class: 'row'},
                    h('input', {type: 'number', id: 'age-value', name: 'basics.ageValue', min: 0, max: 60, step: '0.5', class: 'num-input'}),
                    h('select', {name: 'basics.ageUnit', 'aria-label': 'Unit for age'},
                        h('option', {value: 'WEEKS'}, 'weeks'),
                        h('option', {value: 'MONTHS', selected: true}, 'months'),
                        h('option', {value: 'YEARS'}, 'years')),
                    h('label', {class: 'check compact'}, h('input', {type: 'checkbox', name: 'basics.ageApprox'}), h('span', {}, 'approx.')))),
            h('div', {class: 'field'},
                h('label', {class: 'field-label', for: 'weight'}, 'Weight (kilograms, optional)'),
                h('div', {class: 'row'},
                    h('input', {type: 'number', id: 'weight', name: 'basics.weightKg', min: 0, max: 150, step: '0.1', class: 'num-input'}),
                    h('span', {class: 'unit'}, 'kg'),
                    h('label', {class: 'check compact'}, h('input', {type: 'checkbox', name: 'basics.weightApprox'}), h('span', {}, 'approx.'))))),
        textField('basics.breed', 'Breed / type (optional)', {max: 80, list: 'breed-list', placeholder: 'For example Labrador retriever'}),
        h('datalist', {id: 'breed-list'}),
        h('div', {class: 'checks'},
            h('label', {class: 'check'}, h('input', {type: 'checkbox', name: 'basics.mixedBreed'}), h('span', {}, 'Mixed breed')),
            h('label', {class: 'check'}, h('input', {type: 'checkbox', name: 'basics.possiblyMixed'}), h('span', {}, 'Possibly mixed with another breed')))
    ));

    form.append(section('Health',
        h('div', {class: 'tri-list'},
            HEALTH.map(([f, l]) => triState(`health.${f}`, l)),
            HEALTH_WITH_TEXT.map(([f, l, tf, ph]) => h('div', {class: 'tri-with-text'},
                triState(`health.${f}`, l),
                h('div', {class: 'sub-field', 'data-show-when': `health.${f}=YES`, hidden: true},
                    h('input', {type: 'text', name: `health.${tf}`, maxlength: 200, placeholder: ph, 'aria-label': ph})))))
    ));

    form.append(section('Background',
        radioGroup('background', BACKGROUND, 'UNKNOWN', {label: 'Why does the animal need a new home?'})
    ));

    form.append(section('Personality',
        h('div', {id: 'traits'}, checkboxGroup('personality.traits', TRAITS)),
        h('div', {class: 'field'},
            h('label', {class: 'field-label', for: 'special'}, 'Something special about the animal (optional)'),
            h('textarea', {id: 'special', name: 'personality.special', maxlength: 1000, rows: 3,
                placeholder: 'Write special fact about the personality'}),
            h('p', {class: 'hint right'}, h('span', {id: 'special-count'}, '0'), '/1000'))
    ));

    form.append(section('Training and habits',
        h('div', {class: 'tri-list'},
            TRAINING.map(([f, l, sp]) => {
                const row = triState(`training.${f}`, l);
                if (sp) row.dataset.species = sp.join(' ');
                return row;
            }))
    ));

    form.append(h('fieldset', {class: 'card section', 'data-species': 'DOG CAT RABBIT BIRD'},
        h('legend', {}, 'Special to the species'),
        h('div', {'data-species': 'DOG'},
            checkboxGroup(null, SPECIES_CHECKS.DOG, {multi: false}),
            radioGroup('speciesDetails.activityLevel', [['', 'Ignore'], ['LOW', 'Low'], ['MEDIUM', 'Medium'], ['HIGH', 'High']], '', {label: 'Activity level'})),
        h('div', {'data-species': 'CAT'},
            checkboxGroup(null, SPECIES_CHECKS.CAT, {multi: false}),
            radioGroup('speciesDetails.catTemperament', [['', 'Ignore'], ['AFFECTIONATE', 'Mostly affectionate'], ['INDEPENDENT', 'Mostly independent']], '', {label: 'Affectionate or independent'})),
        h('div', {'data-species': 'RABBIT'}, checkboxGroup(null, SPECIES_CHECKS.SMALL, {multi: false})),
        h('div', {'data-species': 'BIRD'}, checkboxGroup(null, SPECIES_CHECKS.BIRD, {multi: false}))
    ));
    form.querySelectorAll('[data-species] .checks input[type=checkbox]:not([data-multi])').forEach(cb => {
        if (!cb.name.startsWith('speciesDetails.')) cb.name = `speciesDetails.${cb.name}`;
    });

    form.append(section('Relations to others',
        radioGroup('relations.children', CHILDREN, 'UNKNOWN', {label: 'Children'}),
        radioGroup('relations.dogs', DOGS, 'UNKNOWN', {label: 'Other dogs'}),
        radioGroup('relations.cats', CATS, 'UNKNOWN', {label: 'Cats'}),
        radioGroup('relations.otherAnimals', TRI.slice().sort((a, b) => (a[0] === 'UNKNOWN' ? -1 : b[0] === 'UNKNOWN' ? 1 : 0)), 'UNKNOWN', {label: 'Other animals'})
    ));

    form.append(section('What the new family should be prepared for',
        checkboxGroup('familyNeeds', FAMILY_NEEDS),
        textField('familyNeedsOther', 'Something else (write it yourself)', {max: 120})
    ));

    form.append(section('Who are we dreaming of?',
        checkboxGroup('dreamOwner', DREAM),
        textField('dreamOwnerOther', 'Something else (write it yourself)', {max: 120})));

    form.append(section('Photo and video',
        h('div', {id: 'drop-zone', class: 'drop-zone', tabindex: 0, role: 'button'},
            h('p', {class: 'drop-text'}, 'Drag a photo or video here, or click to choose'),
            h('p', {class: 'hint'}, 'JPG, PNG, WebP (max 10 MB) or MP4, MOV (max 50 MB). One file per animal.'),
            h('input', {type: 'file', id: 'media-input', accept: '.jpg,.jpeg,.png,.webp,.mp4,.mov,image/jpeg,image/png,image/webp,video/mp4,video/quicktime', hidden: true})),
        h('p', {id: 'media-error', class: 'error-text', role: 'alert', hidden: true}),
        h('div', {id: 'media-preview', class: 'media-preview', hidden: true})
    ));

    form.append(section('Publishing',
        radioGroup('publication.outputType', OUTPUT_TYPES, 'ADOPTION_TEXT', {label: 'What should be written?'}),
        radioGroup('publication.length', LENGTHS, 'MEDIUM', {label: 'Length'})
    ));

    wireForm(form);
}

function currentSpecies() {
    const r = document.querySelector('input[name="basics.species"]:checked');
    return r ? r.value : null;
}

function applySpecies() {
    const species = currentSpecies();
    document.querySelectorAll('[data-species]').forEach(el => {
        const list = el.dataset.species.split(' ');
        el.hidden = !species || !list.includes(species);
    });
    const dl = document.getElementById('breed-list');
    dl.innerHTML = '';
    (BREEDS[species] || []).forEach(b => dl.append(h('option', {value: b})));
}

function applyConditionals() {
    document.querySelectorAll('[data-show-when]').forEach(el => {
        const [name, value] = el.dataset.showWhen.split('=');
        const checked = document.querySelector(`input[name="${name}"]:checked`);
        el.hidden = !(checked && checked.value === value);
    });
}

function wireForm(form) {
    form.addEventListener('change', (e) => {
        if (e.target.name === 'basics.species') applySpecies();
        applyConditionals();
    });
    const special = document.getElementById('special');
    special.addEventListener('input', () => { document.getElementById('special-count').textContent = special.value.length; });
    form.addEventListener('submit', (e) => e.preventDefault());
    wireMedia();
    applySpecies();
    applyConditionals();
}

//photo and video
function mediaElement(media, small) {
    if (media.kind === 'video') {
        return h('video', {src: media.url, controls: true, playsinline: true, class: small ? 'media small' : 'media', preload: 'metadata'});
    }
    return h('img', {src: media.url, alt: 'Photo of the animal (preview only)', class: small ? 'media small' : 'media'});
}

function wireMedia() {
    const zone = document.getElementById('drop-zone');
    const input = document.getElementById('media-input');
    zone.addEventListener('click', () => input.click());
    zone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
    input.addEventListener('change', () => { if (input.files[0]) setMedia(input.files[0]); input.value = ''; });
    ['dragenter', 'dragover'].forEach(t => zone.addEventListener(t, (e) => { e.preventDefault(); zone.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(t => zone.addEventListener(t, (e) => { e.preventDefault(); zone.classList.remove('over'); }));
    zone.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length > 1) return mediaError('You can only choose one file per animal.');
        if (files[0]) setMedia(files[0]);
    });
}

function mediaError(msg) {
    const el = document.getElementById('media-error');
    el.textContent = msg;
    el.hidden = !msg;
}

function setMedia(file) {
    const isPhoto = PHOTO_TYPES.includes(file.type);
    const isVideo = VIDEO_TYPES.includes(file.type) || /\.mov$/i.test(file.name) && file.type === '';
    if (!isPhoto && !isVideo) return mediaError('This file type cannot be used. Choose a photo (JPG, PNG, WebP) or a video (MP4, MOV).');
    if (isPhoto && file.size > MAX_PHOTO) return mediaError('The photo is too large. It can be at most 10 MB.');
    if (isVideo && file.size > MAX_VIDEO) return mediaError('The video is too large. It can be at most 50 MB.');
    mediaError('');
    clearMedia();
    state.media = {url: URL.createObjectURL(file), kind: isPhoto ? 'image' : 'video', name: file.name};
    const preview = document.getElementById('media-preview');
    preview.append(
        mediaElement(state.media, false),
        h('div', {class: 'media-actions'},
            h('span', {class: 'muted'}, file.name),
            h('a', {class: 'btn btn-small btn-ghost', href: state.media.url, download: file.name}, 'Download photo'),
            h('button', {type: 'button', class: 'btn btn-small btn-ghost', onclick: clearMedia}, 'Remove')));
    preview.hidden = false;
}

function clearMedia() {
    if (state.media) URL.revokeObjectURL(state.media.url);
    state.media = null;
    const preview = document.getElementById('media-preview');
    if (preview) { preview.innerHTML = ''; preview.hidden = true; }
}

//Generate text button.
document.addEventListener('DOMContentLoaded', buildForm);
