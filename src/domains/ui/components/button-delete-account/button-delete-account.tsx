'use client';

import { deleteUserByIdFromUser } from '@/domains/dashboard/actions/user';
import { Button } from '@/domains/ui/components/button/button';
import { signOut, useSession } from '@/lib/auth-client';
import * as Dialog from '@radix-ui/react-dialog';

import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

const ButtonDeleteAccount = ({
  translationTheme,
  translationText,
  className,
}: {
  translationTheme: string;
  translationText: string;
  className: string;
}) => {
  const t = useTranslations(translationTheme);
  const tA = useTranslations('Accessibility');
  const { data: session } = useSession();
  const router = useRouter();

  const deleteUser = async () => {
    if (session?.user?.id) {
      await deleteUserByIdFromUser(session?.user?.id);
    }
    await signOut();
    router.push('/');
  };

  return (
    <>
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button variant={'destructive'} className={className}>
            {t(translationText)}
          </Button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-background opacity-60 data-[state=open]:animate-overlayShow" />
          <Dialog.Content className="fixed left-1/2 top-1/2 max-h-[85vh] w-[90vw] max-w-112.5 -translate-x-1/2 -translate-y-1/2 rounded-md border border-surface-raised-border bg-surface-raised text-on-surface-raised p-[25px] shadow-[0_10px_38px_-10px_rgb(0_0_0/0.6)] focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:animate-contentShow">
            <Dialog.Title className="m-0 text-[17px] font-bold">
              {t(translationText)}
            </Dialog.Title>
            <Dialog.Description className="mb-5 mt-2.5 text-[15px] leading-normal text-on-surface-raised-muted">
              {t('areYouSure')}
            </Dialog.Description>

            <div className="mt-[25px] flex justify-end gap-3">
              <Dialog.Close asChild>
                <Button variant={'outline'}>{t('cancel')}</Button>
              </Dialog.Close>
              <form>
                <Button variant={'destructive'} formAction={deleteUser}>
                  {t(translationText)}
                </Button>
              </form>
            </div>
            <Dialog.Close asChild>
              <button
                className="absolute right-2.5 top-2.5 inline-flex size-6.25 appearance-none items-center justify-center rounded-full text-on-surface-raised transition-colors hover:text-accent-red focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                type="button"
                aria-label={tA('closeDialog')}
              >
                <span aria-hidden="true">X</span>
              </button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
};
export default ButtonDeleteAccount;
