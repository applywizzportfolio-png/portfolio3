import { IProject } from '@/types';
import data from '../data.json';

export const PROFILE = {
    // AI_EDITABLE_START
    name: data.profile.name,
    bannerTitlePart1: data.profile.bannerTitlePart1,
    bannerTitlePart2: data.profile.bannerTitlePart2,
    bannerDescription: data.profile.bannerDescription,
    aboutMeHeading: data.profile.aboutMeHeading,
    aboutMeSubtitle: data.profile.aboutMeSubtitle,
    aboutMeGreeting: data.profile.aboutMeGreeting,
    aboutMeDescription1: data.profile.aboutMeDescription1,
    aboutMeDescription2: data.profile.aboutMeDescription2,
    // AI_EDITABLE_END
};

export const STATS = [
    // AI_EDITABLE_START
    ...data.stats
    // AI_EDITABLE_END
];

export const GENERAL_INFO = {
    // AI_EDITABLE_START
    ...data.generalInfo
    // AI_EDITABLE_END
};

export const SOCIAL_LINKS = [
    // AI_EDITABLE_START
    ...data.socialLinks
    // AI_EDITABLE_END
];

export const MENU_LINKS = [
    // AI_EDITABLE_START
    ...data.menuLinks
    // AI_EDITABLE_END
];

export const MY_STACK = {
    // AI_EDITABLE_START
    ...data.myStack
    // AI_EDITABLE_END
};

export const PROJECTS: IProject[] = [
    // AI_EDITABLE_START
    ...data.projects
    // AI_EDITABLE_END
];

export const MY_EXPERIENCE = [
    // AI_EDITABLE_START
    ...data.myExperience
    // AI_EDITABLE_END
];
