import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path : 'remote',
        loadChildren : () => loadRemoteModule({
        remoteName: 'remoteApp',
        exposedModule: './routes',
      }).then((m) => { console.log(m); return m.routes}),
    },
    {
      path : 'docs',
      loadComponent : () => import('./page/docs/docs').then((m) => m.Docs)
    },
    {
      path: 'contact',
      loadComponent: () => import('./page/contact/contact').then((m) => m.Contact)
    },
    {
      path : 'operator',
      loadComponent : () => import('./page/operator/operator').then( m => m.ZipOperator)
    },
    {
      path: 'autosave',
      loadComponent: () => import('./page/autosave/autosave').then(m => m.Autosave)
    },
    {
      path: 'combine-latest',
      loadComponent: () => import('./page/combine-latest/combine-latest').then(m => m.CombineLatestComponent)
    }
];
