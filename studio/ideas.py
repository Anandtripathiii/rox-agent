"""Story starters: rule x twist x stakes. Free and offline. An AI should develop the best one with GUIDE.md chapter 4."""
import random
RULES = ['every child is given a sealed box at birth, and opening it is forbidden', 'your shadow has its own level', 'everyone can hear a clock counting down, but nobody knows to what', 'the last person to fall asleep must guard the gate', 'every lie you tell grows a new door in your house', 'your pet decides which job you get', 'people pay with memories instead of money', 'nobody is allowed to look up after sunset', 'every wall is built from old promises', 'the weakest student is crowned king for one day', 'every birthday, one thing you own comes alive', 'you must fight the statue of your future self', 'each family protects one monster', 'the snow never melts, because it is listening', 'your name disappears when people forget you']
ME = ['Mine was empty.', 'Except me.', 'Mine had been broken since birth.', 'Mine was the only one that spoke back.', 'I was the first in three hundred years to say no.', 'Mine was the size of a grape.', 'I had two.']
TWIST = ['the thing everyone mocked was holding the town together', 'the villain was the last person who tried to save them', 'the hero is the reason the rule exists', 'the prize was a prison', 'the monster was only trying to return something', 'the town itself is alive', 'the rule was written by the hero, years from now']
BEAT = ['the sky turns red', 'the ground cracks open', 'every bell rings at once', 'the statues turn their heads', 'the gates close by themselves', 'everyone freezes except the hero']
PLACES = ['castle -> hall -> arena -> castle', 'street -> school -> crypt -> street', 'snow -> bedroom -> forest -> snow', 'castle -> throne -> prison -> castle', 'school -> graveyard -> temple -> school']
def make(n=8, seed=None):
    r = random.Random(seed); L = []
    for i in range(n): L.append(f'{i + 1}. HOOK: "In this town, {r.choice(RULES)}. {r.choice(ME)}"\n   BIG MOMENT: {r.choice(BEAT)}.\n   TWIST: {r.choice(TWIST)}.\n   PLACES: {r.choice(PLACES)}')
    return '\n\n'.join(L)
