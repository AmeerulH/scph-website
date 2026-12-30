import {gtp2026ResourceType} from './gtp2026ResourceType'
import {gtp2026ResourcesPageType} from './gtp2026ResourcesPageType'
import {gtp2026VideoType} from './gtp2026VideoType'
import {cmsSandboxPageType} from './cmsSandboxPageType'
import {gtpAboutPageBandObjectTypes} from './objects/gtpAboutPageBands'
import {gtpAboutWhatIsBandType} from './objects/gtpAboutWhatIsBandType'
import {gtp2026AboutPageType} from './gtp2026AboutPageType'
import {gtp2026BizForumPageType} from './gtp2026BizForumPageType'
import {gtp2026GetInvolvedPageType} from './gtp2026GetInvolvedPageType'
import {gtp2026SpeakersPageType} from './gtp2026SpeakersPageType'
import {gtp2026SpeakerType} from './gtp2026SpeakerType'
import {gtp2026NewsArticleType} from './gtp2026NewsArticleType'
import {gtp2026MediaPageType} from './gtp2026MediaPageType'
import {gtp2026SustainabilityPageType} from './gtp2026SustainabilityPageType'
import {gtp2026BookLaunchPageType} from './gtp2026BookLaunchPageType'
import {gtp2026SubmissionsPageType} from './gtp2026SubmissionsPageType'
import {
  gtp2026AbstractFormCopyType,
  gtp2026SubmissionsEvalCriterionGroupType,
  gtp2026SubmissionsRichSectionType,
  gtp2026WorkshopFormCopyType,
} from './gtp2026SubmissionsFormCopyTypes'
import {
  gtp2026SubmissionsPillarSlotType,
  gtp2026SubmissionsThemeSlotType,
} from './gtp2026SubmissionsSlotTypes'
import {
  footerLinkColumnType,
  footerNavLinkType,
  footerSocialLinkType,
  gtpFooterContactRowType,
  gtpFooterImportantDateType,
} from './footerObjectTypes'
import {gtp2026CommitteeMemberType} from './gtp2026CommitteeMemberType'
import {gtp2026FooterType} from './gtp2026FooterType'
import {gtp2026FaqAccordionItemType} from './gtp2026FaqAccordionItemType'
import {gtp2026FaqGroupType} from './gtp2026FaqGroupType'
import {gtp2026HighlightSessionSlotType} from './gtp2026HighlightSessionSlotType'
import {gtp2026HighlightSpeakerType} from './gtp2026HighlightSpeakerType'
import {gtp2026ProgrammeType} from './gtp2026ProgrammeType'
import {gtp2026ProgrammeActivityPageType} from './gtp2026ProgrammeActivityPageType'
import {scphFooterType} from './scphFooterType'
import {scphHomePageType} from './scphHomePageType'
import {scphJournalistWorkshopsPageType} from './scphJournalistWorkshopsPageType'
import {scphMeetTheTeamPageType} from './scphMeetTheTeamPageType'
import {scphPriorityType} from './scphPriorityType'
import {scphSectionPageTypes} from './scphSectionsPageTypes'
import {
  scphHomeObjectTypes,
  sectionObjectTypes,
  scphPageBandObjectTypes,
  scphMediaPageObjectTypes,
} from './objects'
import {programmeDayType} from './programmeDayType'
import {programmeSessionType} from './programmeSessionType'
import {programmeSpeakerType} from './programmeSpeakerType'
import {programmeWorkshopType} from './programmeWorkshopType'
import {programmeResearchPresentationType} from './programmeResearchPresentationType'
import {programmeResearchTableType} from './programmeResearchTableType'
import {teamMemberType} from './teamMemberType'

export const schemaTypes = [
  gtp2026ResourceType,
  gtp2026ResourcesPageType,
  gtp2026VideoType,
  programmeSpeakerType,
  programmeResearchPresentationType,
  programmeResearchTableType,
  programmeWorkshopType,
  programmeSessionType,
  programmeDayType,
  gtp2026ProgrammeType,
  gtp2026ProgrammeActivityPageType,
  gtp2026HighlightSessionSlotType,
  gtp2026HighlightSpeakerType,
  gtp2026CommitteeMemberType,
  footerNavLinkType,
  footerLinkColumnType,
  footerSocialLinkType,
  gtpFooterImportantDateType,
  gtpFooterContactRowType,
  gtp2026FaqAccordionItemType,
  gtp2026FaqGroupType,
  ...gtpAboutPageBandObjectTypes,
  gtpAboutWhatIsBandType,
  gtp2026AboutPageType,
  gtp2026SubmissionsPillarSlotType,
  gtp2026SubmissionsThemeSlotType,
  gtp2026SubmissionsRichSectionType,
  gtp2026SubmissionsEvalCriterionGroupType,
  gtp2026AbstractFormCopyType,
  gtp2026WorkshopFormCopyType,
  gtp2026SubmissionsPageType,
  gtp2026GetInvolvedPageType,
  gtp2026SpeakersPageType,
  gtp2026SpeakerType,
  gtp2026MediaPageType,
  gtp2026NewsArticleType,
  gtp2026SustainabilityPageType,
  gtp2026BookLaunchPageType,
  gtp2026BizForumPageType,
  teamMemberType,
  ...sectionObjectTypes,
  ...scphHomeObjectTypes,
  ...scphPageBandObjectTypes,
  ...scphMediaPageObjectTypes,
  cmsSandboxPageType,
  scphFooterType,
  gtp2026FooterType,
  scphHomePageType,
  scphPriorityType,
  scphMeetTheTeamPageType,
  scphJournalistWorkshopsPageType,
  ...scphSectionPageTypes,
]
