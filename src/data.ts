export const lensData = {
  "sections": [
    {
      "sectionName": "Control.Lens (Getting)",
      "url": "http://ekmett.github.io/lens/Control-Lens.html",
      "operators": [
        {
          "combinators": [
            {
              "name": "view",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:view",
              "typeSignature": "view :: MonadReader s m => Getting a s a -> m a"
            },
            {
              "name": "^.",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:-94-.",
              "typeSignature": "(^.) :: s -> Getting a s a -> a infixl 8"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": "use",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:use",
              "typeSignature": "use :: MonadState s m => Getting a s a -> m a"
            }
          ],
          "statefulWithResult": [],
          "notes": "View a single target, or fold multiple monoidal targets.",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "views",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:views",
              "typeSignature": "views :: (Profunctor p, MonadReader s m) => Optical p (->) (Const r) s s a a -> p a r -> m r"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": "uses",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:uses",
              "typeSignature": "uses :: (Profunctor p, MonadState s m) => Optical p (->) (Const r) s s a a -> p a r -> m r"
            }
          ],
          "statefulWithResult": [],
          "notes": "View/fold after applying a function.",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "to",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:to",
              "typeSignature": "to :: (Profunctor p, Contravariant f) => (s -> a) -> Optical' p p f s a"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [],
          "statefulWithResult": [],
          "notes": "Build a getter from a plain function.",
          "noteLinks": []
        }
      ]
    },
    {
      "sectionName": "Control.Lens (Setting)",
      "url": "http://ekmett.github.io/lens/Control-Lens.html",
      "operators": [
        {
          "combinators": [
            {
              "name": "set",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:set",
              "typeSignature": "set :: ASetter s t a b -> b -> s -> t"
            },
            {
              "name": ".~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:.-126-",
              "typeSignature": "(.~) :: ASetter s t a b -> b -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<.~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-60-.-126-",
              "typeSignature": "(<.~) :: ASetter s t a b -> b -> s -> (b, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "assign",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:assign",
              "typeSignature": "assign :: MonadState s m => ASetter s s a b -> b -> m ()"
            },
            {
              "name": ".=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:.-61-",
              "typeSignature": "(.=) :: MonadState s m => ASetter s s a b -> b -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<.=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-60-.-61-",
              "typeSignature": "(<.=) :: MonadState s m => ASetter s s a b -> b -> m b infix 4"
            }
          ],
          "notes": "Replace target(s) with value.\n      \n         <<.~  and\n      \n         <<.= \n      return the old value.",
          "noteLinks": [
            {
              "name": "<<.~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60-.-126-",
              "typeSignature": "(<<.~) :: Optical (->) q ((,) a) s t a b -> b -> q s (a, t) infixr 4"
            },
            {
              "name": "<<.=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60-.-61-",
              "typeSignature": "(<<.=) :: MonadState s m => LensLike ((,) a) s s a b -> b -> m a infix 4"
            }
          ]
        },
        {
          "combinators": [
            {
              "name": "over",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:over",
              "typeSignature": "over :: Profunctor p => Setting p s t a b -> p a b -> s -> t"
            },
            {
              "name": "%~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-37--126-",
              "typeSignature": "(%~) :: Profunctor p => Setting p s t a b -> p a b -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<%~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--37--126-",
              "typeSignature": "(<%~) :: Profunctor p => Optical p q ((,) b) s t a b -> p a b -> q s (b, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "%=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-37--61-",
              "typeSignature": "(%=) :: (Profunctor p, MonadState s m) => Setting p s s a b -> p a b -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<%=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--37--61-",
              "typeSignature": "(<%=) :: (Profunctor p, MonadState s m) => Over p ((,) b) s s a b -> p a b -> m b infix 4"
            }
          ],
          "notes": "Replace target(s) by applying function.\n      \n        <<%~ and\n      \n        <<%=\n      return the old value",
          "noteLinks": [
            {
              "name": "<<%~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60--37--126-",
              "typeSignature": "(<<%~) :: Strong p => Optical p q ((,) a) s t a b -> p a b -> q s (a, t) infixr 4"
            },
            {
              "name": "<<%=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60--37--61-",
              "typeSignature": "(<<%=) :: (Strong p, MonadState s m) => Over p ((,) a) s s a b -> p a b -> m a infix 4"
            }
          ]
        },
        {
          "combinators": [
            {
              "name": "setting",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:setting",
              "typeSignature": "setting :: ((a -> b) -> s -> t) -> IndexPreservingSetter s t a b"
            },
            {
              "name": "upon",
              "url": "https://ekmett.github.io/lens/Data-Data-Lens.html#v:upon",
              "typeSignature": "upon :: forall p f s a. (Indexable [Int] p, Applicative f, Data s, Data a) => (s -> a) -> p a (f a) -> s -> f s"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [],
          "statefulWithResult": [],
          "notes": "Build a setter from a map-like function.",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "id",
              "url": null
            },
            {
              "name": "%%~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-37--37--126-",
              "typeSignature": "(%%~) :: Optical p q f s t a b -> p a (f b) -> q s (f t) infixr 4"
            },
            {
              "name": "traverseOf",
              "url": "https://ekmett.github.io/lens/Control-Lens-Traversal.html#v:traverseOf",
              "typeSignature": "traverseOf :: Over p f s t a b -> p a (f b) -> s -> f t"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": "%%=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-37--37--61-",
              "typeSignature": "(%%=) :: MonadState s m => Over p ((,) r) s s a b -> p a (r, b) -> m r infix 4"
            }
          ],
          "statefulWithResult": [],
          "notes": "Update target(s) with an Applicative or auxiliary result.",
          "noteLinks": []
        }
      ]
    },
    {
      "sectionName": "Control.Lens.FoldControl.Lens.Prism",
      "url": "http://ekmett.github.io/lens/Control-Lens-Fold.html",
      "operators": [
        {
          "combinators": [
            {
              "name": "review",
              "url": "https://ekmett.github.io/lens/Control-Lens-Prism.html#v:review"
            },
            {
              "name": "#",
              "url": "https://hackage.haskell.org/package/lens-4.16/docs/Control-Lens-Operators.html#v:-35-",
              "typeSignature": "(#) :: AReview t b -> b -> t infixr 8 Source"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": "reuse",
              "url": "https://hackage.haskell.org/package/lens-4.16/docs/Control-Lens-Review.html#v:reuse",
              "typeSignature": "reuse :: MonadState b m => AReview t b -> m t Source"
            }
          ],
          "statefulWithResult": [],
          "notes": "Choose a branch of a sum type",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "preview",
              "url": "https://ekmett.github.io/lens/Control-Lens-Fold.html#v:preview",
              "typeSignature": "preview :: MonadReader s m => Getting (First a) s a -> m (Maybe a)"
            },
            {
              "name": "^?",
              "url": "https://ekmett.github.io/lens/Control-Lens-Fold.html#v:-94--63-",
              "typeSignature": "(^?) :: s -> Getting (First a) s a -> Maybe a infixl 8"
            },
            {
              "name": "firstOf",
              "url": "https://ekmett.github.io/lens/Control-Lens-Fold.html#v:firstOf",
              "typeSignature": "firstOf :: Getting (Leftmost a) s a -> s -> Maybe a"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": "preuse",
              "url": "https://hackage.haskell.org/package/lens-4.16/docs/Control-Lens-Fold.html#v:preuse",
              "typeSignature": "preuse :: MonadState s m => Getting (First a) s a -> m (Maybe a) Source"
            }
          ],
          "statefulWithResult": [],
          "notes": "Get the first target or Nothing if there are no targets.",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "previews",
              "url": "https://ekmett.github.io/lens/Control-Lens-Prism.html#v:previews"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": "preuses",
              "url": "https://hackage.haskell.org/package/lens-4.16/docs/Control-Lens-Fold.html#v:preuses",
              "typeSignature": "preuses :: MonadState s m => Getting (First r) s a -> (a -> r) -> m (Maybe r) Source"
            }
          ],
          "statefulWithResult": [],
          "notes": "preview after applying a function",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "toListOf",
              "url": "https://ekmett.github.io/lens/Control-Lens-Fold.html#v:toListOf",
              "typeSignature": "toListOf :: Getting (Endo [a]) s a -> s -> [a]"
            },
            {
              "name": "^..",
              "url": "https://ekmett.github.io/lens/Control-Lens-Fold.html#v:-94-..",
              "typeSignature": "(^..) :: s -> Getting (Endo [a]) s a -> [a] infixl 8"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [],
          "statefulWithResult": [],
          "notes": "Return a list of the target(s)",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "itoListOf",
              "url": "https://ekmett.github.io/lens/Control-Lens-Fold.html#v:itoListOf",
              "typeSignature": "itoListOf :: IndexedGetting i (Endo [(i, a)]) s a -> s -> [(i, a)]"
            },
            {
              "name": "^@..",
              "url": "https://ekmett.github.io/lens/Control-Lens-Fold.html#v:-94--64-..",
              "typeSignature": "(^@..) :: s -> IndexedGetting i (Endo [(i, a)]) s a -> [(i, a)] infixl 8"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [],
          "statefulWithResult": [],
          "notes": "Return a list of (index,target) pairs.",
          "noteLinks": []
        }
      ]
    },
    {
      "sectionName": "Control.Lens (Getting Indexed)",
      "url": "http://ekmett.github.io/lens/Control-Lens.html",
      "operators": [
        {
          "combinators": [
            {
              "name": "iview",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:iview",
              "typeSignature": "iview :: MonadReader s m => IndexedGetting i (i, a) s a -> m (i, a)"
            },
            {
              "name": "^@.",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:-94--64-.",
              "typeSignature": "(^@.) :: s -> IndexedGetting i (i, a) s a -> (i, a) infixl 8"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": "iuse",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:iuse",
              "typeSignature": "iuse :: MonadState s m => IndexedGetting i (i, a) s a -> m (i, a)"
            }
          ],
          "statefulWithResult": [],
          "notes": "View the index and value of an IndexedGetter or IndexedLens.",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "iviews",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:iviews",
              "typeSignature": "iviews :: MonadReader s m => IndexedGetting i r s a -> (i -> a -> r) -> m r"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": "iuses",
              "url": "https://ekmett.github.io/lens/Control-Lens-Getter.html#v:iuses",
              "typeSignature": "iuses :: MonadState s m => IndexedGetting i r s a -> (i -> a -> r) -> m r"
            }
          ],
          "statefulWithResult": [],
          "notes": "View a function of the index and value of an IndexedGetter into the current environment.",
          "noteLinks": []
        }
      ]
    },
    {
      "sectionName": "Control.Lens (Setting Indexed)",
      "url": "http://ekmett.github.io/lens/Control-Lens.html",
      "operators": [
        {
          "combinators": [
            {
              "name": "iset",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:iset",
              "typeSignature": "iset :: AnIndexedSetter i s t a b -> (i -> b) -> s -> t"
            },
            {
              "name": ".@~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:.-64--126-",
              "typeSignature": "(.@~) :: AnIndexedSetter i s t a b -> (i -> b) -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": ".@=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:.-64--61-",
              "typeSignature": "(.@=) :: MonadState s m => AnIndexedSetter i s s a b -> (i -> b) -> m () infix 4"
            }
          ],
          "statefulWithResult": [],
          "notes": "Set target(s) with access to the index.",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "iover",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:iover",
              "typeSignature": "iover :: AnIndexedSetter i s t a b -> (i -> a -> b) -> s -> t"
            },
            {
              "name": "%@~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Operators.html#v:-37--64--126-",
              "typeSignature": "(%@~) :: AnIndexedSetter i s t a b -> (i -> a -> b) -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<%@~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Operators.html#v:-60--37--64--126-",
              "typeSignature": "(<%@~) :: Optical (Indexed i) q ((,) b) s t a b -> (i -> a -> b) -> q s (b, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "%@=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Operators.html#v:-37--64--61-",
              "typeSignature": "(%@=) :: MonadState s m => AnIndexedSetter i s s a b -> (i -> a -> b) -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<%@=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Operators.html#v:-60--37--64--61-",
              "typeSignature": "(<%@=) :: MonadState s m => IndexedLensLike i ((,) b) s s a b -> (i -> a -> b) -> m b infix 4"
            }
          ],
          "notes": "Update target(s) with access to the index.",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "withIndex",
              "url": "https://ekmett.github.io/lens/Control-Lens-Indexed.html#v:withIndex",
              "typeSignature": "withIndex :: (Indexable i p, Functor f) => p (i, s) (f (j, t)) -> Indexed i s (f t)"
            },
            {
              "name": "itraverseOf",
              "url": "https://ekmett.github.io/lens/Control-Lens-IndexedTraversal.html#v:itraverseOf"
            },
            {
              "name": "%%@~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Operators.html#v:-37--37--64--126-",
              "typeSignature": "(%%@~) :: IndexedLensLike i f s t a b -> (i -> a -> f b) -> s -> f t infixr 4"
            }
          ],
          "combinatorsWithResult": [],
          "stateful": [
            {
              "name": "%%@=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Operators.html#v:-37--37--64--61-",
              "typeSignature": "(%%@=) :: MonadState s m => IndexedLensLike i ((,) r) s s a b -> (i -> a -> (r, b)) -> m r infix 4"
            }
          ],
          "statefulWithResult": [],
          "notes": "Update target(s) with an Applicative or auxiliary result with access to the index.",
          "noteLinks": []
        }
      ]
    },
    {
      "sectionName": "Control.Lens (math)",
      "url": "http://ekmett.github.io/lens/Control-Lens.html",
      "operators": [
        {
          "combinators": [
            {
              "name": "+~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-43--126-",
              "typeSignature": "(+~) :: Num a => ASetter s t a a -> a -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<+~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--43--126-",
              "typeSignature": "(<+~) :: Num a => Optical (->) q ((,) a) s t a a -> a -> q s (a, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "+=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-43--61-",
              "typeSignature": "(+=) :: (MonadState s m, Num a) => ASetter' s a -> a -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<+=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--43--61-",
              "typeSignature": "(<+=) :: (MonadState s m, Num a) => LensLike' ((,) a) s a -> a -> m a infix 4"
            }
          ],
          "notes": "Add to target(s)",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "-~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-45--126-",
              "typeSignature": "(-~) :: Num a => ASetter s t a a -> a -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<-~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--45--126-",
              "typeSignature": "(<-~) :: Num a => Optical (->) q ((,) a) s t a a -> a -> q s (a, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "-=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-45--61-",
              "typeSignature": "(-=) :: (MonadState s m, Num a) => ASetter' s a -> a -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<-=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--45--61-",
              "typeSignature": "(<-=) :: (MonadState s m, Num a) => LensLike' ((,) a) s a -> a -> m a infix 4"
            }
          ],
          "notes": "Subtract from target(s)",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "*~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-42--126-",
              "typeSignature": "(*~) :: Num a => ASetter s t a a -> a -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<*~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--42--126-",
              "typeSignature": "(<*~) :: Num a => Optical (->) q ((,) a) s t a a -> a -> q s (a, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "*=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-42--61-",
              "typeSignature": "(*=) :: (MonadState s m, Num a) => ASetter' s a -> a -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<*=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--42--61-",
              "typeSignature": "(<*=) :: (MonadState s m, Num a) => LensLike' ((,) a) s a -> a -> m a infix 4"
            }
          ],
          "notes": "Multiply target(s)",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "//~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-47--47--126-",
              "typeSignature": "(//~) :: Fractional a => ASetter s t a a -> a -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<//~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--47--47--126-",
              "typeSignature": "(<//~) :: Fractional a => Optical (->) q ((,) a) s t a a -> a -> q s (a, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "//=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-47--47--61-",
              "typeSignature": "(//=) :: (MonadState s m, Fractional a) => ASetter' s a -> a -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<//=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--47--47--61-",
              "typeSignature": "(<//=) :: (MonadState s m, Fractional a) => LensLike' ((,) a) s a -> a -> m a infix 4"
            }
          ],
          "notes": "Divide target(s)",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "^~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-94--126-",
              "typeSignature": "(^~) :: (Num a, Integral e) => ASetter s t a a -> e -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<^~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--94--126-",
              "typeSignature": "(<^~) :: (Num a, Integral e) => Optical (->) q ((,) a) s t a a -> e -> q s (a, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "^=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-94--61-",
              "typeSignature": "(^=) :: (MonadState s m, Num a, Integral e) => ASetter' s a -> e -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<^=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--94--61-",
              "typeSignature": "(<^=) :: (MonadState s m, Num a, Integral e) => LensLike' ((,) a) s a -> e -> m a infix 4"
            }
          ],
          "notes": "Raise target(s) to a non-negative Integral power",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "^^~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-94--94--126-",
              "typeSignature": "(^^~) :: (Fractional a, Integral e) => ASetter s t a a -> e -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<^^~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--94--94--126-",
              "typeSignature": "(<^^~) :: (Fractional a, Integral e) => Optical (->) q ((,) a) s t a a -> e -> q s (a, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "^^=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-94--94--61-",
              "typeSignature": "(^^=) :: (MonadState s m, Fractional a, Integral e) => ASetter' s a -> e -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<^^=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--94--94--61-",
              "typeSignature": "(<^^=) :: (MonadState s m, Fractional a, Integral e) => LensLike' ((,) a) s a -> e -> m a infix 4"
            }
          ],
          "notes": "Raise target(s) to an Integral power",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "**~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-42--42--126-",
              "typeSignature": "(**~) :: Floating a => ASetter s t a a -> a -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<**~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--42--42--126-",
              "typeSignature": "(<**~) :: Floating a => Optical (->) q ((,) a) s t a a -> a -> q s (a, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "**=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-42--42--61-",
              "typeSignature": "(**=) :: (MonadState s m, Floating a) => ASetter' s a -> a -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<**=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--42--42--61-",
              "typeSignature": "(<**=) :: (MonadState s m, Floating a) => LensLike' ((,) a) s a -> a -> m a infix 4"
            }
          ],
          "notes": "Raise target(s) to an arbitrary power",
          "noteLinks": []
        }
      ]
    },
    {
      "sectionName": "Control.Lens (logic)",
      "url": "http://ekmett.github.io/lens/Control-Lens.html",
      "operators": [
        {
          "combinators": [
            {
              "name": "||~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-124--124--126-",
              "typeSignature": "(||~) :: ASetter s t Bool Bool -> Bool -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<||~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--124--124--126-",
              "typeSignature": "(<||~) :: Optical (->) q ((,) Bool) s t Bool Bool -> Bool -> q s (Bool, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "||=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-124--124--61-",
              "typeSignature": "(||=) :: MonadState s m => ASetter' s Bool -> Bool -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<||=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--124--124--61-",
              "typeSignature": "(<||=) :: MonadState s m => LensLike' ((,) Bool) s Bool -> Bool -> m Bool infix 4"
            }
          ],
          "notes": "Logically or target(s)",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "&&~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-38--38--126-",
              "typeSignature": "(&&~) :: ASetter s t Bool Bool -> Bool -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<&&~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--38--38--126-",
              "typeSignature": "(<&&~) :: Optical (->) q ((,) Bool) s t Bool Bool -> Bool -> q s (Bool, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "&&=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-38--38--61-",
              "typeSignature": "(&&=) :: MonadState s m => ASetter' s Bool -> Bool -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<&&=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--38--38--61-",
              "typeSignature": "(<&&=) :: MonadState s m => LensLike' ((,) Bool) s Bool -> Bool -> m Bool infix 4"
            }
          ],
          "notes": "Logically and target(s)",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "<>~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-60--62--126-",
              "typeSignature": "(<>~) :: Monoid a => ASetter s t a a -> a -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<<>~",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60--62--126-",
              "typeSignature": "(<<>~) :: Monoid m => Optical (->) q ((,) m) s t m m -> m -> q s (m, t) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "<>=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Setter.html#v:-60--62--61-",
              "typeSignature": "(<>=) :: (MonadState s m, Monoid a) => ASetter' s a -> a -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<<>=",
              "url": "https://ekmett.github.io/lens/Control-Lens-Lens.html#v:-60--60--62--61-",
              "typeSignature": "(<<>=) :: (MonadState s m, Monoid r) => LensLike' ((,) r) s r -> r -> m r infix 4"
            }
          ],
          "notes": "mappend to the target monoidal value(s)",
          "noteLinks": []
        }
      ]
    },
    {
      "sectionName": "Data.Bits.Lens",
      "url": "http://ekmett.github.io/lens/Data-Bits-Lens.html",
      "operators": [
        {
          "combinators": [
            {
              "name": ".|.~",
              "url": "https://ekmett.github.io/lens/Data-Bits-Lens.html#v:-124--126-"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<.|.~",
              "url": "https://ekmett.github.io/lens/Data-Bits-Lens.html#v:-60--124--126-"
            }
          ],
          "stateful": [
            {
              "name": ".|.=",
              "url": "https://ekmett.github.io/lens/Data-Bits-Lens.html#v:-124--61-"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<.|.=",
              "url": "https://ekmett.github.io/lens/Data-Bits-Lens.html#v:-60--124--61-"
            }
          ],
          "notes": "Bitwise or target(s)",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": ".&.~",
              "url": "https://ekmett.github.io/lens/Data-Bits-Lens.html#v:-38--126-"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<.&.~",
              "url": "https://ekmett.github.io/lens/Data-Bits-Lens.html#v:-60--38--126-"
            }
          ],
          "stateful": [
            {
              "name": ".&.=",
              "url": "https://ekmett.github.io/lens/Data-Bits-Lens.html#v:-38--61-"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<.&.=",
              "url": "https://ekmett.github.io/lens/Data-Bits-Lens.html#v:-60--38--61-"
            }
          ],
          "notes": "Bitwise and target(s)",
          "noteLinks": []
        }
      ]
    },
    {
      "sectionName": "System.FilePath.Lens",
      "url": "http://ekmett.github.io/lens/System-FilePath-Lens.html",
      "operators": [
        {
          "combinators": [
            {
              "name": "</>~",
              "url": "https://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--47--62--126-",
              "typeSignature": "(</>~) :: ASetter s t FilePath FilePath -> FilePath -> s -> t infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<</>~",
              "url": "https://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--60--47--62--126-",
              "typeSignature": "(<</>~) :: LensLike ((,) FilePath) s a FilePath FilePath -> FilePath -> s -> (FilePath, a) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "</>=",
              "url": "https://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--47--62--61-",
              "typeSignature": "(</>=) :: MonadState s m => ASetter' s FilePath -> FilePath -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<</>=",
              "url": "https://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--60--47--62--61-",
              "typeSignature": "(<</>=) :: MonadState s m => LensLike' ((,) FilePath) s FilePath -> FilePath -> m FilePath infix 4"
            }
          ],
          "notes": "Append a relative path to a FilePath",
          "noteLinks": []
        },
        {
          "combinators": [
            {
              "name": "<.>~",
              "url": "https://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60-.-62--126-",
              "typeSignature": "(<.>~) :: ASetter s a FilePath FilePath -> String -> s -> a infixr 4"
            }
          ],
          "combinatorsWithResult": [
            {
              "name": "<<.>~",
              "url": "https://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--60-.-62--126-",
              "typeSignature": "(<<.>~) :: LensLike ((,) FilePath) s a FilePath FilePath -> String -> s -> (FilePath, a) infixr 4"
            }
          ],
          "stateful": [
            {
              "name": "<.>=",
              "url": "https://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60-.-62--61-",
              "typeSignature": "(<.>=) :: MonadState s m => ASetter' s FilePath -> String -> m () infix 4"
            }
          ],
          "statefulWithResult": [
            {
              "name": "<<.>=",
              "url": "https://ekmett.github.io/lens/System-FilePath-Lens.html#v:-60--60-.-62--61-",
              "typeSignature": "(<<.>=) :: MonadState s m => LensLike' ((,) FilePath) s FilePath -> String -> m FilePath infix 4"
            }
          ],
          "notes": "Append a file extension to a FilePath",
          "noteLinks": []
        }
      ]
    }
  ]
};
