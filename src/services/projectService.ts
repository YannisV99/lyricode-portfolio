import type { ProjectDetailInterface } from '@/interfaces'
import { lnrAssets } from '@/assets/images/showcase/lockNRoll'
import { splinergyAssets } from '@/assets/images/showcase/splinergy'

export const getLockNRollConfig = (t: (key: string) => string): ProjectDetailInterface => ({
  id: 'lock-n-roll',
  title: t('projectList.lNR.brandName'),
  subtitle: t('projectDetailList.lNR.description'),
  logo: lnrAssets.logo,
  officialSite: 'https://www.locknrollbox.com',
  subSegment: [
    {
      id: 'status',
      label: t('segment.statusBilling'),
      overview: {
        description: t('projectDetailList.lNR.statusBilling.description'),
        solved: Array.from({ length: 4 }, (_, i) =>
          t(`projectDetailList.lNR.statusBilling.solved.s${i + 1}`),
        ),
      },
      highlights: [1, 2, 3].map((i) => ({
        title: t(`projectDetailList.lNR.statusBilling.highlights.h${i}`),
        description: t(`projectDetailList.lNR.statusBilling.highlights.h${i}Desc`),
      })),
      showcase: [
        {
          title: t('projectDetailList.lNR.statusBilling.showcase.showcase1'),
          type: 'video',
          src: lnrAssets.statusVideo,
        },
        {
          title: t('projectDetailList.lNR.statusBilling.showcase.showcase2'),
          type: 'video',
          src: lnrAssets.billingVideo,
        },
        {
          title: t('projectDetailList.lNR.statusBilling.showcase.showcase3'),
          type: 'image',
          src: lnrAssets.notFoundImage,
        },
      ],
    },
    {
      id: 'kiosk',
      label: t('segment.kiosk'),
      overview: {
        description: t('projectDetailList.lNR.kiosk.description'),
        solved: Array.from({ length: 4 }, (_, i) =>
          t(`projectDetailList.lNR.kiosk.solved.s${i + 1}`),
        ),
      },
      highlights: [1, 2].map((i) => ({
        title: t(`projectDetailList.lNR.kiosk.highlights.h${i}`),
        description: t(`projectDetailList.lNR.kiosk.highlights.h${i}Desc`),
      })),
      showcase: [
        {
          title: t('projectDetailList.lNR.kiosk.showcase.showcase1'),
          type: 'video',
          src: lnrAssets.kioskVideo,
        },
        {
          title: t('projectDetailList.lNR.kiosk.showcase.showcase2'),
          type: 'video',
          src: lnrAssets.verificationVideo,
        },
        {
          title: t('projectDetailList.lNR.kiosk.showcase.showcase3'),
          type: 'video',
          src: lnrAssets.paymentVideo,
        },
      ],
    },
    {
      id: 'admin',
      label: t('segment.admin'),
      overview: {
        description: t('projectDetailList.lNR.admin.description'),
        solved: Array.from({ length: 3 }, (_, i) =>
          t(`projectDetailList.lNR.admin.solved.s${i + 1}`),
        ),
      },
      highlights: [1, 2, 3].map((i) => ({
        title: t(`projectDetailList.lNR.admin.highlights.h${i}`),
        description: t(`projectDetailList.lNR.admin.highlights.h${i}Desc`),
      })),
      showcase: [
        {
          title: t('projectDetailList.lNR.admin.showcase.showcase1'),
          type: 'image',
          src: lnrAssets.adminDashboard,
        },
        {
          title: t('projectDetailList.lNR.admin.showcase.showcase2'),
          type: 'image',
          src: lnrAssets.adminOrderDetail,
        },
        {
          title: t('projectDetailList.lNR.admin.showcase.showcase3'),
          type: 'image',
          src: lnrAssets.adminOrder,
        },
      ],
    },
  ],
})

export const getSplinergyConfig = (t: (key: string) => string): ProjectDetailInterface => ({
  id: 'splinergy',
  title: t('projectList.splinergy.brandName'),
  subtitle: t('projectDetailList.splinergy.description'),
  logo: splinergyAssets.logo,
  officialSite: 'https://splinergy.com',
  subSegment: [
    {
      id: 'super',
      label: t('segment.superAdmin'),
      overview: {
        description: t('projectDetailList.splinergy.superAdmin.description'),
        solved: Array.from({ length: 3 }, (_, i) =>
          t(`projectDetailList.splinergy.superAdmin.solved.s${i + 1}`),
        ),
      },
      highlights: [1, 2, 3].map((i) => ({
        title: t(`projectDetailList.splinergy.superAdmin.highlights.h${i}`),
        description: t(`projectDetailList.splinergy.superAdmin.highlights.h${i}Desc`),
      })),
      showcase: [
        {
          title: t('projectDetailList.splinergy.superAdmin.showcase.showcase1'),
          type: 'image',
          src: splinergyAssets.superAdminDashboard,
        },
        {
          title: t('projectDetailList.splinergy.superAdmin.showcase.showcase2'),
          type: 'image',
          src: splinergyAssets.superAdminSwitchDetail,
        },
      ],
    },
    {
      id: 'admin',
      label: t('segment.admin'),
      overview: {
        description: t('projectDetailList.splinergy.admin.description'),
        solved: Array.from({ length: 3 }, (_, i) =>
          t(`projectDetailList.splinergy.admin.solved.s${i + 1}`),
        ),
      },
      highlights: [1, 2, 3].map((i) => ({
        title: t(`projectDetailList.splinergy.admin.highlights.h${i}`),
        description: t(`projectDetailList.splinergy.admin.highlights.h${i}Desc`),
      })),
      showcase: [
        {
          title: t('projectDetailList.splinergy.admin.showcase.showcase1'),
          type: 'image',
          src: splinergyAssets.adminDashboard,
        },
        {
          title: t('projectDetailList.splinergy.admin.showcase.showcase2'),
          type: 'image',
          src: splinergyAssets.adminProperties,
        },
      ],
    },
    {
      id: 'user',
      label: t('segment.client'),
      overview: {
        description: t('projectDetailList.splinergy.client.description'),
        solved: Array.from({ length: 3 }, (_, i) =>
          t(`projectDetailList.splinergy.client.solved.s${i + 1}`),
        ),
      },
      highlights: [1, 2, 3].map((i) => ({
        title: t(`projectDetailList.splinergy.client.highlights.h${i}`),
        description: t(`projectDetailList.splinergy.client.highlights.h${i}Desc`),
      })),
      showcase: [
        {
          title: t('projectDetailList.splinergy.client.showcase.showcase1'),
          type: 'image',
          src: splinergyAssets.userDashboard,
        },
        {
          title: t('projectDetailList.splinergy.client.showcase.showcase2'),
          type: 'video',
          src: splinergyAssets.userWalletVideo,
        },
        {
          title: t('projectDetailList.splinergy.client.showcase.showcase3'),
          type: 'image',
          src: splinergyAssets.userRoomDetail,
        },
      ],
    },
  ],
})

export const getProjectDetails = (t: (key: string) => string): ProjectDetailInterface[] => {
  return [getLockNRollConfig(t), getSplinergyConfig(t)]
}
